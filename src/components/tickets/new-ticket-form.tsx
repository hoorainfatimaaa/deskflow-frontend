'use client';

import { useActionState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { createTicketAction } from '@/app/(app)/tickets/actions';
import { initialTicketState } from '@/lib/ticket-form';
import { btnPrimary, btnSecondary, inputBase } from '@/components/ui/styles';

const border = (hasError: boolean) => (hasError ? 'border-red-500' : 'border-slate-300 dark:border-slate-700');

export function NewTicketForm({ onDone }: { onDone: () => void }) {
  const queryClient = useQueryClient();
  const [state, formAction, pending] = useActionState(createTicketAction, initialTicketState);

  useEffect(() => {
    if (state.status === 'success') {
      toast.success(`Ticket #${state.ticketNumber} created`);
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      onDone();
    }
  }, [state, queryClient, onDone]);

  const fe = state.fieldErrors;

  return (
    <form
      key={state.nonce}
      action={formAction}
      noValidate
      className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <h2 className="text-lg font-semibold">New ticket</h2>

      {state.message && (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {state.message}
        </div>
      )}

      <div className="space-y-1">
        <label htmlFor="title" className="block text-sm font-medium">Title</label>
        <input
          id="title" name="title" defaultValue={state.values.title}
          aria-invalid={fe.title ? true : undefined} aria-describedby={fe.title ? 'title-error' : undefined}
          className={`${inputBase} ${border(!!fe.title)}`}
        />
        {fe.title && <p id="title-error" className="text-sm text-red-600 dark:text-red-400">{fe.title}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="description" className="block text-sm font-medium">Description</label>
        <textarea
          id="description" name="description" rows={4} defaultValue={state.values.description}
          aria-invalid={fe.description ? true : undefined} aria-describedby={fe.description ? 'description-error' : undefined}
          className={`${inputBase} ${border(!!fe.description)}`}
        />
        {fe.description && <p id="description-error" className="text-sm text-red-600 dark:text-red-400">{fe.description}</p>}
      </div>

      <div className="space-y-1">
        <label htmlFor="priority" className="block text-sm font-medium">Priority</label>
        <select
          id="priority" name="priority" defaultValue={state.values.priority}
          aria-invalid={fe.priority ? true : undefined} aria-describedby={fe.priority ? 'priority-error' : undefined}
          className={`${inputBase} ${border(!!fe.priority)}`}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        {fe.priority && <p id="priority-error" className="text-sm text-red-600 dark:text-red-400">{fe.priority}</p>}
      </div>

      <div className="flex gap-2">
        <button type="submit" disabled={pending} className={btnPrimary}>
          {pending ? 'Creating...' : 'Create ticket'}
        </button>
        <button type="button" onClick={onDone} className={btnSecondary}>Cancel</button>
      </div>
    </form>
  );
}