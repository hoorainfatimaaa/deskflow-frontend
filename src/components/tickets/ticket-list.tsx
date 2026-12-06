import Link from 'next/link';
import { formatDate } from '@/lib/format';
import type { Ticket } from '@/lib/types';
import { PriorityBadge, StatusBadge } from '@/components/ui/badges';

export function TicketList({ tickets, showCustomer }: { tickets: Ticket[]; showCustomer: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">List of tickets</caption>
        <thead className="bg-slate-50 text-xs uppercase text-slate-600 dark:bg-slate-900 dark:text-slate-400">
          <tr>
            <th scope="col" className="px-4 py-3">#</th>
            <th scope="col" className="px-4 py-3">Title</th>
            <th scope="col" className="px-4 py-3">Status</th>
            <th scope="col" className="px-4 py-3">Priority</th>
            {showCustomer && <th scope="col" className="px-4 py-3">Customer</th>}
            <th scope="col" className="px-4 py-3">Assignee</th>
            <th scope="col" className="px-4 py-3">Created</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {tickets.map((t) => (
            <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-slate-900/60">
              <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{t.number}</td>
              <td className="px-4 py-3 font-medium">
                <Link href={`/tickets/${t.id}`} className="text-indigo-700 hover:underline dark:text-indigo-300">
                  {t.title}
                </Link>
              </td>
              <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
              <td className="px-4 py-3"><PriorityBadge priority={t.priority} /></td>
              {showCustomer && <td className="px-4 py-3">{t.createdBy?.name ?? '-'}</td>}
              <td className="px-4 py-3">{t.assignee?.name ?? 'Unassigned'}</td>
              <td className="whitespace-nowrap px-4 py-3">{formatDate(t.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}