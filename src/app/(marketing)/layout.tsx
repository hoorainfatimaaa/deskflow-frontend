import type { ReactNode } from 'react';
import { MarketingHeader } from '@/components/marketing-header';

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <MarketingHeader />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
        DeskFlow, a multi-tenant support-ticket platform.
      </footer>
    </div>
  );
}