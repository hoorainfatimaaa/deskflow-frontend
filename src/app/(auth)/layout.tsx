import Link from 'next/link';
import type { ReactNode } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <Link href="/" className="mb-6 text-2xl font-bold text-indigo-600 dark:text-indigo-400">
        DeskFlow
      </Link>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}