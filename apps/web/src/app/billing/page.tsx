'use client';

import { useAuth } from '@/app/providers/auth-provider';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

type Plan = {
  id: string;
  name: 'Free' | 'Creator' | 'Pro';
  priceCents: number;
  stripePriceId: string | null;
  features: string[];
};

type Subscription = {
  id: string;
  planName: string;
  status: string;
  currentPeriodEnd: string | null;
  cancelAtPeriodEnd: boolean;
};

type Invoice = {
  id: string;
  amountPaidCents: number;
  created: string;
  invoicePdf: string | null;
};

export default function BillingPage() {
  const { user, isLoaded, isSignedIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [plans] = useState<Plan[]>([
    {
      id: 'free',
      name: 'Free',
      priceCents: 0,
      stripePriceId: null,
      features: ['Up to 3 agents', 'Basic AI access', '1 workspace'],
    },
    {
      id: 'creator',
      name: 'Creator',
      priceCents: 1900,
      stripePriceId:
        typeof process.env !== 'undefined'
          ? process.env.NEXT_PUBLIC_STRIPE_CREATOR_PRICE_ID || ''
          : '',
      features: [
        'Up to 20 agents',
        'Advanced AI models',
        'Unlimited workspaces',
        'Priority support',
      ],
    },
    {
      id: 'pro',
      name: 'Pro',
      priceCents: 4900,
      stripePriceId:
        typeof process.env !== 'undefined'
          ? process.env.NEXT_PUBLIC_STRIPE_PRO_PRICE_ID || ''
          : '',
      features: [
        'Unlimited agents',
        'Full AI suite + tools',
        'Team collaboration',
        'Custom integrations',
        'SLA & priority support',
      ],
    },
  ]);

  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      router.push('/login');
      return;
    }

    loadBillingData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded, isSignedIn]);

  async function loadBillingData() {
    try {
      // In a real setup, you'd fetch from your API:
      // GET /api/billing/subscription and /api/billing/invoices
      // For now, we'll simulate "no subscription" until you implement the API.
      setSubscription(null);
      setInvoices([]);
    } catch (err) {
      console.error('[billing] load error:', err);
    } finally {
      setLoading(false);
    }
  }

  const handleUpgrade = async (plan: Plan) => {
    if (!plan.stripePriceId) {
      alert('No price configured for this plan.');
      return;
    }

    const res = await fetch('/api/stripe/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        priceId: plan.stripePriceId,
        planName: plan.name,
      }),
    });

    const data = await res.json();
    if (!res.ok || !data.url) {
      alert('Failed to start checkout.');
      return;
    }

    window.location.href = data.url;
  };

  const handleManage = async () => {
    const res = await fetch('/api/stripe/portal', {
      method: 'POST',
    });

    const data = await res.json();
    if (!res.ok || !data.url) {
      alert('No active subscription found or billing not configured.');
      return;
    }

    window.location.href = data.url;
  };

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading billing…</p>
      </div>
    );
  }

  if (!isSignedIn || !user) {
    return null;
  }

  const currentPlanName = subscription?.planName || 'Free';

  return (
    <div className="mx-auto max-w-6xl space-y-8 p-4">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing & Plans</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Manage your subscription, view invoices, and track usage.
        </p>
      </div>

      {/* Current plan + manage */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Current plan</p>
            <p className="text-2xl font-semibold">{currentPlanName}</p>
            {subscription?.status && (
              <p className="text-xs text-muted-foreground">
                Status: {subscription.status}
              </p>
            )}
            {subscription?.currentPeriodEnd && (
              <p className="text-xs text-muted-foreground">
                Renews:{' '}
                {new Date(subscription.currentPeriodEnd).toLocaleDateString()}
              </p>
            )}
          </div>
          <div className="flex gap-2">
            {subscription ? (
              <button
                onClick={handleManage}
                className="rounded-md border bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
              >
                Manage billing
              </button>
            ) : (
              <button
                onClick={() => {
                  const creator = plans.find((p) => p.name === 'Creator');
                  if (creator?.stripePriceId) handleUpgrade(creator);
                }}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                Start free trial
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Plans */}
      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan) => {
          const isCurrent = plan.name === currentPlanName;
          const isPaid = plan.priceCents > 0;

          return (
            <div
              key={plan.id}
              className="flex flex-col rounded-xl border bg-card p-6 shadow-sm"
            >
              <div className="mb-4">
                <h2 className="text-xl font-semibold">{plan.name}</h2>
                <p className="mt-2 text-3xl font-bold">
                  {plan.priceCents === 0
                    ? 'Free'
                    : `$${(plan.priceCents / 100).toFixed(2)}`}
                  {isPaid && <span className="text-sm font-normal">/mo</span>}
                </p>
              </div>

              <ul className="mb-6 space-y-2 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="mt-1 text-green-500">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                {isCurrent ? (
                  <div className="w-full rounded-md border bg-background px-4 py-2 text-center text-sm font-medium">
                    Current plan
                  </div>
                ) : isPaid ? (
                  <button
                    onClick={() => handleUpgrade(plan)}
                    className="w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                  >
                    Upgrade to {plan.name}
                  </button>
                ) : (
                  <div className="w-full rounded-md border bg-background px-4 py-2 text-center text-sm font-medium">
                    Downgrade to Free
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Usage meter */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Usage this month</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Track your AI requests, agents, and workspace usage.
        </p>

        <div className="mt-4 space-y-4">
          <UsageBar
            label="AI requests"
            used={1200}
            limit={5000}
            unit="requests"
          />
          <UsageBar
            label="Active agents"
            used={4}
            limit={20}
            unit="agents"
          />
          <UsageBar
            label="Workspace storage"
            used={1.2}
            limit={10}
            unit="GB"
          />
        </div>
      </div>

      {/* Invoices */}
      <div className="rounded-xl border bg-card p-6 shadow-sm">
        <h3 className="text-lg font-semibold">Invoice history</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Download and view your past invoices.
        </p>

        {invoices.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">
            No invoices yet. When you have a paid subscription, invoices will
            appear here.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2 font-medium">Date</th>
                  <th className="py-2 font-medium">Amount</th>
                  <th className="py-2 font-medium">Status</th>
                  <th className="py-2 font-medium">Invoice</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b last:border-0">
                    <td className="py-2">
                      {new Date(inv.created).toLocaleDateString()}
                    </td>
                    <td className="py-2">
                      ${(inv.amountPaidCents / 100).toFixed(2)}
                    </td>
                    <td className="py-2">
                      <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-800">
                        Paid
                      </span>
                    </td>
                    <td className="py-2">
                      {inv.invoicePdf ? (
                        <a
                          href={inv.invoicePdf}
                          target="_blank"
                          rel="noreferrer"
                          className="text-primary hover:underline"
                        >
                          Download
                        </a>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {searchParams.get('session_id') && (
        <div className="rounded-md bg-green-50 p-4 text-sm text-green-900">
          Payment successful. Your subscription is being activated. Refresh this
          page in a few seconds to see your updated plan.
        </div>
      )}
    </div>
  );
}

function UsageBar({
  label,
  used,
  limit,
  unit,
}: {
  label: string;
  used: number;
  limit: number;
  unit: string;
}) {
  const percent = Math.min(100, Math.round((used / limit) * 100));

  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          {used} / {limit} {unit}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
