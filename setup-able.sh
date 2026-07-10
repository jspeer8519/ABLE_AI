#!/usr/bin/env bash
set -e

echo "=== ABLE Platform Setup ==="

# 1. Align Prisma versions in packages/db
echo "[1/7] Aligning Prisma versions..."
cd /workspaces/ABLE-AI-PLATFORM

# Update packages/db/package.json to use Prisma v7
cat > packages/db/package.json << 'PKGJSON'
{
  "name": "@able/db",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "types": "./lib/client.ts",
  "exports": {
    ".": {
      "import": "./lib/client.ts"
    }
  },
  "scripts": {
    "db:push": "prisma db push",
    "db:migrate": "prisma migrate dev",
    "db:studio": "prisma studio",
    "db:seed": "tsx prisma/seed.ts"
  },
  "devDependencies": {
    "@prisma/client": "^7.8.0",
    "prisma": "^7.8.0",
    "tsx": "^4.0.0",
    "typescript": "catalog:dev"
  }
}
PKGJSON

# 2. Remove duplicate / unused Prisma files
echo "[2/7] Cleaning duplicate Prisma files..."
rm -f packages/db/prisma/schema.prisma
rm -f packages/db/lib/client.ts
rm -f prisma.config.ts

# 3. Install dependencies
echo "[3/7] Installing dependencies..."
pnpm install

# 4. Generate Prisma client from web app schema
echo "[4/7] Generating Prisma client..."
cd /workspaces/ABLE-AI-PLATFORM/apps/web
npx prisma generate

# 5. Create .env.local template if missing
echo "[5/7] Creating .env.local template..."
cd /workspaces/ABLE-AI-PLATFORM/apps/web
if [ ! -f .env.local ]; then
  cat > .env.local << 'ENVLOCAL'
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# AI (OpenAI)
OPENAI_API_KEY=sk-...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
ENVLOCAL
  echo ".env.local created – fill in your keys."
else
  echo ".env.local already exists."
fi

# 6. Create core server files: Stripe + AI
echo "[6/7] Creating Stripe + AI server files..."

cd /workspaces/ABLE-AI-PLATFORM/apps/web

# Ensure src/lib directory exists
mkdir -p src/lib

# Stripe server client
cat > src/lib/stripe.ts << 'STRIPELIB'
import Stripe from 'stripe';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

if (!stripeSecretKey) {
  throw new Error('Missing STRIPE_SECRET_KEY in environment');
}

export const stripe = new Stripe(stripeSecretKey, {
  apiVersion: '2025-07-30',
  typescript: true,
});
STRIPELIB

# Ensure API routes directories exist
mkdir -p src/app/api/stripe/checkout
mkdir -p src/app/api/stripe/webhook
mkdir -p src/app/api/ai/chat

# Stripe checkout route
cat > src/app/api/stripe/checkout/route.ts << 'CHECKOUTROUTE'
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseServer } from '@/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const supabase = supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { priceId, planName } = body as { priceId: string; planName: string };

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/billing`,
      metadata: {
        supabaseUserId: user.id,
        planName,
      },
      customer_email: user.email ?? undefined,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('[stripe/checkout] error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
CHECKOUTROUTE

# Stripe webhook route
cat > src/app/api/stripe/webhook/route.ts << 'WEBHOOKROUTE'
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get('stripe-signature') as string;

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json(
      { error: 'Webhook secret not configured' },
      { status: 500 }
    );
  }

  let event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error('[stripe/webhook] signature error:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as any;
      const userId = session.metadata?.supabaseUserId;
      const subscriptionId = session.subscription as string | undefined;
      if (!userId || !subscriptionId) break;

      const subscription = await stripe.subscriptions.retrieve(subscriptionId);
      const planName = subscription.metadata?.planName || 'Pro';

      const { data: plan } = await supabase
        .from('Plan')
        .select('id')
        .eq('name', planName)
        .single();

      if (!plan) break;

      await supabase
        .from('Subscription')
        .upsert({
          userId,
          organizationId: 'default-org',
          planId: plan.id,
          stripeSubscriptionId: subscriptionId,
          status: subscription.status,
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
          cancelAtPeriodEnd: !!subscription.cancel_at_period_end,
        });

      break;
    }

    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const subscription = event.data.object as any;
      const stripeSubscriptionId = subscription.id;

      const { data: existing } = await supabase
        .from('Subscription')
        .select('id')
        .eq('stripeSubscriptionId', stripeSubscriptionId)
        .single();

      if (!existing) break;

      await supabase
        .from('Subscription')
        .update({
          status: subscription.status,
          cancelAtPeriodEnd: !!subscription.cancel_at_period_end,
          currentPeriodEnd: subscription.current_period_end
            ? new Date(subscription.current_period_end * 1000)
            : null,
        })
        .eq('id', existing.id);

      break;
    }
  }

  return NextResponse.json({ received: true });
}
WEBHOOKROUTE

# AI chat route
cat > src/app/api/ai/chat/route.ts << 'AICHATROUTE'
import { NextRequest, NextResponse } from 'next/server';
import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { supabaseServer } from '@/supabase/server';

export async function POST(req: NextRequest) {
  try {
    const supabase = supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { messages, conversationId } = body as {
      messages: { role: 'user' | 'assistant'; content: string }[];
      conversationId?: string;
    };

    const lastUserMessage = messages.filter((m) => m.role === 'user').pop();
    if (!lastUserMessage) {
      return NextResponse.json({ error: 'No user message' }, { status: 400 });
    }

    const result = streamText({
      model: openai('gpt-4o-mini'),
      messages,
    });

    // Optional: store conversation/messages in Supabase using user.id + conversationId

    return result.toDataStreamResponse();
  } catch (err) {
    console.error('[ai/chat] error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
AICHATROUTE

# 7. Install AI SDK if missing
echo "[7/7] Installing AI SDK..."
cd /workspaces/ABLE-AI-PLATFORM/apps/web
pnpm add ai @ai-sdk/openai

echo ""
echo "=== Setup complete ==="
echo "Next steps:"
echo "1. Fill in apps/web/.env.local with real keys."
echo "2. Run: cd apps/web && pnpm dev"
echo "3. Open http://localhost:3000"
