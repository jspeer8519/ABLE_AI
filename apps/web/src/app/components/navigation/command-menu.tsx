'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const items = [
  { label: 'Dashboard', href: '/dashboard' },
  { label: 'AI Assistant', href: '/ai' },
  { label: 'Agents', href: '/agents' },
  { label: 'Knowledge', href: '/knowledge' },
  { label: 'Automations', href: '/automations' },
  { label: 'Projects', href: '/projects' },
  { label: 'Analytics', href: '/analytics' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Billing', href: '/billing' },
  { label: 'Notifications', href: '/notifications' },
  { label: 'Settings', href: '/settings' },
];

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-md border bg-background px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent md:flex"
      >
        <span>Search…</span>
        <kbd className="rounded bg-muted px-1.5 text-xs">⌘K</kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-20"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border bg-card shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="border-b px-4 py-3 text-sm font-medium">
              Quick navigation
            </div>
            <div className="max-h-80 overflow-auto p-2">
              {items.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    router.push(item.href);
                    setOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm hover:bg-accent"
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
