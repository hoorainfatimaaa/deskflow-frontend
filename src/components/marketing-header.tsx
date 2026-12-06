import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { btnPrimary, btnSecondary } from './ui/styles';

export function MarketingHeader() {
  return (
    <header className="border-b border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-lg font-bold text-indigo-600 dark:text-indigo-400">
            DeskFlow
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
            Pricing
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/login" className={btnSecondary}>Log in</Link>
          <Link href="/register" className={btnPrimary}>Get started</Link>
        </div>
      </div>
    </header>
  );
}