import type { Metadata } from 'next';
import { requireSession } from '@/lib/session';
import { TicketsView } from '@/components/tickets/tickets-view';

export const metadata: Metadata = { title: 'Tickets' };

export default async function TicketsPage() {
  const user = await requireSession(); // server-side session check
  return <TicketsView role={user.role} />;
}