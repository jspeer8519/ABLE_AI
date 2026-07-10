'use client';

import { useAuth } from '@/app/providers/auth-provider';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/ai', label: 'AI Assistant' },
  { href: '/agents', label: 'Agents' },
  { href: '/knowledge', label: 'Knowledge' },
  { href: '/automations', label: 'Automations' },
  { href: '/projects', label: 'Projects' },
  { href: '/analytics', label: 'Analytics' },
  { href: '/marketplace', label: 'Marketplace' },
  { href: '/billing', label: 'Billing' },
  { href: '/notifications', label: 'Notifications' },
  { href: '/settings', label: 'Settings' },
];

export function Sidebar() {
  const { user, logout, isSignedIn } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <aside className="hidden w-64 flex-col border-r bg-card md:flex">
      <div className="flex h-14 items-center border-b px-4">
        <span className="text-lg font-bold">ABLE</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block rounded-md px-3 py-2 text-sm font-medium ${
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-foreground'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {isSignedIn && user && (
        <div className="border-t p-3">
          <div className="mb-2 truncate text-xs text-muted-foreground">
            {user.email}
          </div>
          <button onClick={handleLogout} className="btn-secondary w-full">
            Log out
          </button>
        </div>
      )}
    </aside>
  );
}
