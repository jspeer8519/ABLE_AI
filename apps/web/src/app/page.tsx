'use client';

import { useAuth } from '@/app/providers/auth-provider';
import Link from 'next/link';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard');
    }
  }, [isLoaded, isSignedIn, router]);

  if (isLoaded && isSignedIn) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Redirecting to dashboard…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
          ABLE AI Platform
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Deploy intelligent agents, automate workflows, and scale your creator
          business with an all‑in‑one AI operating system.
        </p>

        <div className="mt-10 flex items-center justify-center gap-4">
          <Link
            href="/login"
            className="rounded-md border bg-background px-6 py-3 text-sm font-medium hover:bg-accent"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Start free trial
          </Link>
        </div>
      </div>

      <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="AI Agents"
          description="Deploy 100+ specialized agents for marketing, support, content, and operations."
        />
        <FeatureCard
          title="Automations"
          description="Visual workflow builder with triggers, actions, and AI‑powered decisions."
        />
        <FeatureCard
          title="Billing & Growth"
          description="Built‑in subscriptions, usage metering, and revenue analytics."
        />
      </div>
    </div>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
