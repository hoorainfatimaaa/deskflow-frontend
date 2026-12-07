import Link from 'next/link';
import { btnPrimary } from '@/components/ui/styles';

export default function Forbidden() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold text-red-600 dark:text-red-400">403</p>
      <h1 className="text-2xl font-bold">Access denied</h1>
      <p className="text-slate-600 dark:text-slate-300">You do not have permission to view this page. It is for administrators only.</p>
      <Link href="/dashboard" className={btnPrimary}>Back to dashboard</Link>
    </main>
  );
}