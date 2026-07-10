'use client';

import { useAuth } from '@/app/providers/auth-provider';
import { DashboardHeader } from './components/dashboard-header';
import { AiOverviewCard } from './components/ai-overview-card';
import { ProductivityScore } from './components/productivity-score';
import { ActiveAgents } from './components/active-agents';
import { RecentActivity } from './components/recent-activity';
import { UsageSummary } from './components/usage-summary';
import { QuickActions } from './components/quick-actions';

export default function DashboardPage() {
  const { user, isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Loading dashboard…</p>
      </div>
    );
  }

  if (!isSignedIn || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-sm text-muted-foreground">Not signed in.</p>
      </div>
    );
  }

  const userName =
    user.user_metadata?.full_name ||
    user.email?.split('@')[0] ||
    'User';

  return (
    <div className="space-y-6 p-4">
      <DashboardHeader
        userName={userName}
        userEmail={user.email || ''}
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <AiOverviewCard />
        <ProductivityScore />
        <ActiveAgents />
        <UsageSummary />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>
    </div>
  );
}
