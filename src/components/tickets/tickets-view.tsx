'use client';

import { useCallback, useState } from 'react';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { useTickets } from '@/hooks/use-tickets';
import type { Role } from '@/lib/types';
import { Pagination } from '@/components/ui/pagination';
import { Skeleton } from '@/components/ui/skeleton';
import { btnPrimary, btnSecondary, inputBase } from '@/components/ui/styles';
import { NewTicketForm } from './new-ticket-form';
import { TicketList } from './ticket-list';

const PAGE_SIZE = 4; // small on purpose, so pagination is visible with the seeded data
const field = `${inputBase} border-slate-300 dark:border-slate-700`;

export function TicketsView({ role }: { role: Role }) {
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);

  const debouncedSearch = useDebouncedValue(search, 400);
  const { data, isPending, isError, error, isFetching, refetch } = useTickets({
    page, limit: PAGE_SIZE, status, priority, search: debouncedSearch,
  });

  const closeForm = useCallback(() => setShowForm(false), []);
  const isCustomer = role === 'customer';

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{isCustomer ? 'My tickets' : 'Tickets'}</h1>
        <button type="button" className={btnPrimary} aria-expanded={showForm} onClick={() => setShowForm((v) => !v)}>
          New ticket
        </button>
      </div>

      {showForm && <NewTicketForm onDone={closeForm} />}

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="space-y-1">
          <label htmlFor="search" className="block text-sm font-medium">Search</label>
          <input
            id="search" type="search" placeholder="Title or description" className={field} value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <div className="space-y-1">
          <label htmlFor="status" className="block text-sm font-medium">Status</label>
          <select id="status" className={field} value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
            <option value="">All statuses</option>
            <option value="open">Open</option>
            <option value="in_progress">In progress</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
        </div>
        <div className="space-y-1">
          <label htmlFor="priority-filter" className="block text-sm font-medium">Priority</label>
          <select id="priority-filter" className={field} value={priority} onChange={(e) => { setPriority(e.target.value); setPage(1); }}>
            <option value="">All priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      {isPending && (
        <div className="space-y-2" aria-busy="true" aria-label="Loading tickets">
          {Array.from({ length: PAGE_SIZE }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
      )}

      {isError && (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          <p>{error instanceof Error ? error.message : 'Could not load tickets.'}</p>
          <button type="button" className={`${btnSecondary} mt-2`} onClick={() => refetch()}>Try again</button>
        </div>
      )}

      {data && (
        data.data.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
            No tickets match your filters.
          </p>
        ) : (
          <div className={isFetching ? 'opacity-70 transition-opacity' : ''}>
            <TicketList tickets={data.data} showCustomer={!isCustomer} />
            <Pagination page={data.meta.page} totalPages={data.meta.totalPages} total={data.meta.total} onPageChange={setPage} disabled={isFetching} />
          </div>
        )
      )}
    </div>
  );
}