import Link from 'next/link';
import { btnPrimary } from '@/components/ui/styles';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-6xl font-bold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="text-slate-600 dark:text-slate-300">The page you are looking for does not exist.</p>
      <Link href="/" className={btnPrimary}>Go home</Link>
    </main>
  );
}