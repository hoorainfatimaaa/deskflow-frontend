'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { btnPrimary, btnSecondary } from '@/components/ui/styles';

export default function TicketError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="mx-auto max-w-md space-y-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-slate-600 dark:text-slate-300">We could not load this ticket. The server may be unreachable.</p>
      <div className="flex justify-center gap-2">
        <button type="button" onClick={reset} className={btnPrimary}>Try again</button>
        <Link href="/tickets" className={btnSecondary}>Back to tickets</Link>
      </div>
    </div>
  );
}