import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { requireSession } from '@/lib/session';
import { serverApiMaybe } from '@/lib/server-api';
import type { Comment, Paginated, Ticket } from '@/lib/types';
import { TicketDetail } from '@/components/tickets/ticket-detail';

export const metadata: Metadata = { title: 'Ticket' };

export default async function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireSession();

  const [ticket, comments] = await Promise.all([
    serverApiMaybe<{ ticket: Ticket }>(`/tickets/${id}`),
    serverApiMaybe<Paginated<Comment>>(`/tickets/${id}/comments?limit=100`),
  ]);

  // The API answers 404 for unknown ids, other tenants and other customers' tickets
  if (!ticket || !comments) notFound();

  return <TicketDetail ticketId={id} initialTicket={ticket.ticket} initialComments={comments.data} role={user.role} />;
}