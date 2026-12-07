import Link from 'next/link';
import type { ReactNode } from 'react';
import type { SessionUser } from '@/lib/types';
import { NavLinks } from './nav-links';
import { ThemeToggle } from './theme-toggle';
import { LogoutButton } from './logout-button';
import { LiveIndicator } from './live/live-indicator';

export function AppShell({ user, children }: { user: SessionUser; children: ReactNode }) {
  // Menu items are decided on the server from the verified role
  const links = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/tickets', label: 'Tickets' },
    ...(user.role === 'admin' ? [{ href: '/admin/users', label: 'Users' }] : []),
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/dashboard" className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
              DeskFlow
            </Link>
            <NavLinks links={links} />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm">
              {user.name}{' '}
              <span className="ml-1 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium capitalize dark:bg-slate-800">
                {user.role}
              </span>
            </span>
            <LiveIndicator />
            <ThemeToggle />
            <LogoutButton />
          </div>
        </div>
      </header>
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {children}
      </main>
    </div>
  );
}