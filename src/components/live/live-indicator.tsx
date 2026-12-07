'use client';

import { useLiveStatus } from './socket-provider';

const styles = {
  live: { dot: 'bg-green-500', label: 'Live' },
  connecting: { dot: 'bg-amber-500', label: 'Connecting' },
  offline: { dot: 'bg-red-500', label: 'Offline' },
} as const;

export function LiveIndicator() {
  const status = useLiveStatus();
  const s = styles[status];
  return (
    <span role="status" aria-live="polite" className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}