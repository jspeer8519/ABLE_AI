'use client';

import { useAuth } from '@/app/providers/auth-provider';
import { CommandMenu } from '@/app/components/navigation/command-menu';

export function Header() {
  const { user } = useAuth();

  return (
    <header className="flex h-14 items-center justify-between border-b bg-card px-4">
      <div className="flex items-center gap-3">
        <CommandMenu />
        <h2 className="hidden text-sm font-medium text-muted-foreground sm:block">
          {user?.email ?? ''}
        </h2>
      </div>
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-muted-foreground md:inline">
          Enterprise AI OS
        </span>
      </div>
    </header>
  );
}
