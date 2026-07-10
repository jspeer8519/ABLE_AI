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
