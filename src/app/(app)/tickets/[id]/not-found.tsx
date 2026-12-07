import Link from 'next/link';
import { btnPrimary } from '@/components/ui/styles';

export default function TicketNotFound() {
  return (
    <div className="mx-auto max-w-md space-y-4 py-16 text-center">
      <p className="text-5xl font-bold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="text-2xl font-bold">Ticket not found</h1>
      <p className="text-slate-600 dark:text-slate-300">It does not exist, or you do not have access to it.</p>
      <Link href="/tickets" className={btnPrimary}>Back to tickets</Link>
    </div>
  );
}