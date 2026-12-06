import { PRIORITY_LABELS, STATUS_LABELS } from '@/lib/format';
import type { TicketPriority, TicketStatus } from '@/lib/types';

const statusStyle: Record<TicketStatus, string> = {
  open: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200',
  in_progress: 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200',
  resolved: 'bg-green-100 text-green-800 dark:bg-green-950 dark:text-green-200',
  closed: 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200',
};

const priorityStyle: Record<TicketPriority, string> = {
  low: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  medium: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200',
  high: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200',
};

const pill = 'inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium';

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <span className={`${pill} ${statusStyle[status]}`}>{STATUS_LABELS[status]}</span>;
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return <span className={`${pill} ${priorityStyle[priority]}`}>{PRIORITY_LABELS[priority]}</span>;
}