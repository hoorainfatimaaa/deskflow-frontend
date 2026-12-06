'use client';

import { btnSecondary } from './styles';

interface Props {
  page: number;
  totalPages: number;
  total: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
}

export function Pagination({ page, totalPages, total, onPageChange, disabled }: Props) {
  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-between gap-3 pt-4 text-sm">
      <p aria-live="polite">
        Page {page} of {totalPages} ({total} {total === 1 ? 'ticket' : 'tickets'})
      </p>
      <div className="flex gap-2">
        <button type="button" className={btnSecondary} disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)}>
          Previous
        </button>
        <button type="button" className={btnSecondary} disabled={disabled || page >= totalPages} onClick={() => onPageChange(page + 1)}>
          Next
        </button>
      </div>
    </nav>
  );
}