import type { Metadata } from 'next';
import Link from 'next/link';
import { requireSession } from '@/lib/session';
import { serverApi } from '@/lib/server-api';
import type { Paginated, Stats, Ticket } from '@/lib/types';
import { StatCard } from '@/components/stat-card';
import { TicketList } from '@/components/tickets/ticket-list';
import { btnPrimary } from '@/components/ui/styles';

export const metadata: Metadata = { title: 'Dashboard' };

// SSR: rendered on the server for every request, because it depends on the signed-in user
export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const user = await requireSession();

  const [{ stats }, recent] = await Promise.all([
    serverApi<{ stats: Stats }>('/stats'),
    serverApi<Paginated<Ticket>>('/tickets?page=1&limit=5'),
  ]);

  const isCustomer = user.role === 'customer';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-300">
            Welcome back, {user.name}. {isCustomer ? 'These are your tickets.' : 'This is your company overview.'}
          </p>
        </div>
        <Link href="/tickets" className={btnPrimary}>Go to tickets</Link>
      </div>

      <section aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">Ticket counts</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Open" value={stats.open} />
          <StatCard label="In progress" value={stats.in_progress} />
          <StatCard label="Resolved" value={stats.resolved} />
          <StatCard label="Closed" value={stats.closed} />
        </div>
      </section>

      <section aria-labelledby="recent-heading" className="space-y-3">
        <h2 id="recent-heading" className="text-lg font-semibold">Latest tickets</h2>
        {recent.data.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
            No tickets yet.
          </p>
        ) : (
          <TicketList tickets={recent.data} showCustomer={!isCustomer} />
        )}
      </section>
    </div>
  );
}