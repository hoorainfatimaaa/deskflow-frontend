import type { ReactElement } from 'react';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from '@/components/app-shell';
import { TicketDetail } from '@/components/tickets/ticket-detail';
import { apiFetch } from '@/lib/api-client';
import { makeUser, sampleTicket } from './fixtures';

jest.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
  useRouter: () => ({ push: jest.fn(), refresh: jest.fn() }),
}));
jest.mock('@/components/live/live-indicator', () => ({ LiveIndicator: () => null }));
jest.mock('@/lib/api-client');

function renderWithClient(ui: ReactElement) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={client}>{ui}</QueryClientProvider>);
}

describe('navigation depends on the role', () => {
  it('shows the Users link to admins', () => {
    renderWithClient(<AppShell user={makeUser('admin')}>content</AppShell>);
    expect(screen.getByRole('link', { name: 'Users' })).toHaveAttribute('href', '/admin/users');
  });

  it.each(['agent', 'customer'] as const)('hides the Users link from a %s', (role) => {
    renderWithClient(<AppShell user={makeUser(role)}>content</AppShell>);
    expect(screen.queryByRole('link', { name: 'Users' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Tickets' })).toBeInTheDocument();
  });
});

describe('ticket detail depends on the role', () => {
  beforeEach(() => {
    jest.mocked(apiFetch).mockImplementation((path: string) =>
      Promise.resolve(path.includes('/comments') ? { data: [] } : { ticket: sampleTicket })
    );
  });

  it('lets an agent change the status', () => {
    renderWithClient(<TicketDetail ticketId="t1" initialTicket={sampleTicket} initialComments={[]} role="agent" />);
    expect(screen.getByLabelText('Change status')).toBeInTheDocument();
  });

  it('hides the status control from a customer but keeps comments', () => {
    renderWithClient(<TicketDetail ticketId="t1" initialTicket={sampleTicket} initialComments={[]} role="customer" />);
    expect(screen.queryByLabelText('Change status')).not.toBeInTheDocument();
    expect(screen.getByLabelText('Add a comment')).toBeInTheDocument();
  });
});