'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ApiError, apiFetch } from '@/lib/api-client';
import { formatDateTime, STATUS_LABELS } from '@/lib/format';
import { commentSchema } from '@/lib/validation';
import type { Comment, Role, Ticket, TicketStatus } from '@/lib/types';
import { PriorityBadge, StatusBadge } from '@/components/ui/badges';
import { btnPrimary, card, inputBase } from '@/components/ui/styles';

interface Props {
  ticketId: string;
  initialTicket: Ticket;
  initialComments: Comment[];
  role: Role;
}

const STATUSES: TicketStatus[] = ['open', 'in_progress', 'resolved', 'closed'];

export function TicketDetail({ ticketId, initialTicket, initialComments, role }: Props) {
  const queryClient = useQueryClient();
  const ticketKey = ['ticket', ticketId];
  const commentsKey = ['comments', ticketId];

  const [statusError, setStatusError] = useState<string | null>(null);
  const [body, setBody] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);

  // Server-rendered data is the starting point; the cache takes over from here
  const { data: ticket } = useQuery({
    queryKey: ticketKey,
    queryFn: async () => (await apiFetch<{ ticket: Ticket }>(`/tickets/${ticketId}`)).ticket,
    initialData: initialTicket,
  });

  const { data: comments } = useQuery({
    queryKey: commentsKey,
    queryFn: async () => (await apiFetch<{ data: Comment[] }>(`/tickets/${ticketId}/comments?limit=100`)).data,
    initialData: initialComments,
  });

  // Optimistic status change with rollback
  const statusMutation = useMutation({
    mutationFn: async (status: TicketStatus) =>
      (await apiFetch<{ ticket: Ticket }>(`/tickets/${ticketId}`, { method: 'PATCH', body: JSON.stringify({ status }) })).ticket,

    onMutate: async (status) => {
      setStatusError(null);
      await queryClient.cancelQueries({ queryKey: ticketKey }); // a late refetch must not overwrite the optimistic value
      const previous = queryClient.getQueryData<Ticket>(ticketKey);
      if (previous) queryClient.setQueryData<Ticket>(ticketKey, { ...previous, status }); // show it immediately
      return { previous };
    },

    onError: (err, _status, context) => {
      if (context?.previous) queryClient.setQueryData(ticketKey, context.previous); // roll back
      const message = err instanceof ApiError ? err.message : 'Could not change the status. Please try again.';
      setStatusError(message); // inline error
      toast.error('Status not changed');
    },

    onSuccess: (updated) => {
      queryClient.setQueryData(ticketKey, updated);
      toast.success(`Status changed to ${STATUS_LABELS[updated.status]}`);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ticketKey });
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
    },
  });

  const commentMutation = useMutation({
    mutationFn: async (text: string) =>
      (await apiFetch<{ comment: Comment }>(`/tickets/${ticketId}/comments`, { method: 'POST', body: JSON.stringify({ body: text }) })).comment,
    onSuccess: (comment) => {
      queryClient.setQueryData<Comment[]>(commentsKey, (old = []) =>
        old.some((c) => c.id === comment.id) ? old : [...old, comment]
      );
      setBody('');
      setCommentError(null);
      toast.success('Comment added');
    },
    onError: (err) => setCommentError(err instanceof ApiError ? err.message : 'Could not add the comment.'),
  });

  function onSubmitComment(e: FormEvent) {
    e.preventDefault();
    const parsed = commentSchema.safeParse({ body });
    if (!parsed.success) {
      setCommentError(parsed.error.issues[0]?.message ?? 'Invalid comment');
      return;
    }
    setCommentError(null);
    commentMutation.mutate(parsed.data.body);
  }

  const isStaff = role === 'admin' || role === 'agent';
  const closed = ticket.status === 'closed';

  return (
    <div className="space-y-6">
      <Link href="/tickets" className="text-sm font-medium text-indigo-700 hover:underline dark:text-indigo-300">
        &larr; Back to tickets
      </Link>

      <section className={card} aria-labelledby="ticket-title">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Ticket #{ticket.number}</p>
            <h1 id="ticket-title" className="text-2xl font-bold">{ticket.title}</h1>
          </div>
          <div className="flex gap-2" aria-live="polite">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <p className="mt-4 whitespace-pre-wrap">{ticket.description}</p>

        <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Created by</dt>
            <dd className="font-medium">{ticket.createdBy?.name ?? '-'}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Assignee</dt>
            <dd className="font-medium">{ticket.assignee?.name ?? 'Unassigned'}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Created</dt>
            <dd className="font-medium">{formatDateTime(ticket.createdAt)}</dd>
          </div>
        </dl>

        {/* Only admins and agents get the control; the API enforces it as well */}
        {isStaff && (
          <div className="mt-6 max-w-xs space-y-1 border-t border-slate-200 pt-4 dark:border-slate-800">
            <label htmlFor="status-select" className="block text-sm font-medium">Change status</label>
            <select
              id="status-select"
              value={ticket.status}
              disabled={statusMutation.isPending}
              onChange={(e) => statusMutation.mutate(e.target.value as TicketStatus)}
              aria-describedby={statusError ? 'status-error' : 'status-hint'}
              className={`${inputBase} border-slate-300 dark:border-slate-700`}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>{STATUS_LABELS[s]}</option>
              ))}
            </select>
            {statusError ? (
              <p id="status-error" role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
                {statusError}
              </p>
            ) : (
              <p id="status-hint" className="text-xs text-slate-500 dark:text-slate-400">
                Order: Open, In progress, Resolved, Closed
              </p>
            )}
          </div>
        )}
      </section>

      <section aria-labelledby="comments-heading" className="space-y-4">
        <h2 id="comments-heading" className="text-lg font-semibold">Comments ({comments.length})</h2>

        {comments.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 p-6 text-center text-slate-600 dark:border-slate-700 dark:text-slate-300">
            No comments yet.
          </p>
        ) : (
          <ul className="space-y-3">
            {comments.map((c) => (
              <li key={c.id} className={card}>
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-semibold">{c.authorId?.name ?? 'Unknown'}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize dark:bg-slate-800">{c.authorId?.role}</span>
                  <span className="text-slate-500 dark:text-slate-400">{formatDateTime(c.createdAt)}</span>
                </div>
                <p className="mt-2 whitespace-pre-wrap">{c.body}</p>
              </li>
            ))}
          </ul>
        )}

        {closed ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">This ticket is closed, so new comments are disabled.</p>
        ) : (
          <form onSubmit={onSubmitComment} noValidate className={`${card} space-y-3`}>
            <div className="space-y-1">
              <label htmlFor="comment" className="block text-sm font-medium">Add a comment</label>
              <textarea
                id="comment" rows={3} value={body} onChange={(e) => setBody(e.target.value)}
                aria-invalid={commentError ? true : undefined}
                aria-describedby={commentError ? 'comment-error' : undefined}
                className={`${inputBase} ${commentError ? 'border-red-500' : 'border-slate-300 dark:border-slate-700'}`}
              />
              {commentError && <p id="comment-error" role="alert" className="text-sm text-red-600 dark:text-red-400">{commentError}</p>}
            </div>
            <button type="submit" disabled={commentMutation.isPending} className={btnPrimary}>
              {commentMutation.isPending ? 'Sending...' : 'Post comment'}
            </button>
          </form>
        )}
      </section>
    </div>
  );
}