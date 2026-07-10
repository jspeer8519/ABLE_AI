#!/usr/bin/env bash
set -e

echo "=== ABLE Billing Setup (Production-Ready) ==="

cd /workspaces/ABLE-AI-PLATFORM/apps/web

# Ensure directories exist
mkdir -p src/lib
mkdir -p src/app/api/stripe/checkout
mkdir -p src/app/api/stripe/portal
mkdir -p src/app/api/stripe/webhook

echo "[1/4] Creating Stripe server client..."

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

echo "[2/4] Creating Stripe API routes..."

# Checkout route
cat > src/app/api/stripe/checkout/route.ts << 'CHECKOUTROUTE'
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseServer } from '@/supabase/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const supabase = supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { priceId, planName } = body as { priceId: string; planName: string };

    // Get or create Stripe customer and link to user
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('id, stripe_customer_id')
      .eq('id', user.id)
      .single();

    let customerId = profile?.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: {
          supabaseUserId: user.id,
        },
      });
      customerId = customer.id;

      // Create or update profiles row if needed
      if (profile) {
        await supabaseAdmin
          .from('profiles')
          .update({ stripe_customer_id: customerId })
          .eq('id', user.id);
      } else {
        await supabaseAdmin.from('profiles').insert({
          id: user.id,
          email: user.email,
          stripe_customer_id: customerId,
        });
      }
    }

    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${origin}/billing?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/billing`,
      metadata: {
        supabaseUserId: user.id,
        planName,
      },
      allow_promotion_codes: true,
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

# Customer portal route
cat > src/app/api/stripe/portal/route.ts << 'PORTALROUTE'
import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabaseServer } from '@/supabase/server';
import { createClient } from '@supabase/supabase-js';

export async function POST(req: NextRequest) {
  try {
    const supabase = supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('stripe_customer_id')
      .eq('id', user.id)
      .single();

    const customerId = profile?.stripe_customer_id;

    if (!customerId) {
      return NextResponse.json(
        { error: 'No Stripe customer found' },
        { status: 404 }
      );
    }

    const origin = req.headers.get('origin') || process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

    const session = await stripe.billingPortal.sessions.create({
      customer: customerId,
      return_url: `${origin}/billing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('[stripe/portal] error:', err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
PORTALROUTE

# Webhook route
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

      if (!plan) {
        console.error('[webhook] Plan not found:', planName);
        break;
      }

      // Optionally get organizationId from user or profile; here we use a default
      const organizationId = 'default-org';

      await supabase
        .from('Subscription')
        .upsert({
          userId,
          organizationId,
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
        .select('id, userId')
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

echo "[3/4] Updating .env.local template (billing section)..."

cd /workspaces/ABLE-AI-PLATFORM/apps/web

if [ -f .env.local ]; then
  # Append billing-related keys if missing
  if ! grep -q "NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID" .env.local; then
    cat >> .env.local << 'ENVAPPEND'

# Stripe Price IDs (create these in your Stripe dashboard)
NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
ENVAPPEND
    echo "Added Stripe Price ID placeholders to .env.local"
  else
    echo "Stripe Price IDs already present in .env.local"
  fi
else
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

# Stripe Price IDs (create these in your Stripe dashboard)
NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID=price_...
NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_...
ENVLOCAL
  echo ".env.local created – fill in your keys."
fi

echo "[4/4] Billing setup complete."
echo ""
echo "Next manual steps:"
echo "1. In Stripe Dashboard:"
echo "   - Create two products: 'Creator' and 'Pro' (recurring, monthly)."
echo "   - Copy their Price IDs into .env.local:"
echo "     NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID=price_..."
echo "     NEXT_PUBLIC_STRIPE_PRO_PRICE_ID=price_..."
echo ""
echo "2. In Stripe Dashboard > Developers > Webhooks:"
echo "   - Add endpoint: https://your-domain.vercel.app/api/stripe/webhook"
echo "   - Events to listen to:"
echo "     * checkout.session.completed"
echo "     * customer.subscription.updated"
echo "     * customer.subscription.deleted"
echo ""
echo "3. Restart your dev server and open /billing."
