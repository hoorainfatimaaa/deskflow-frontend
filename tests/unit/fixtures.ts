import type { SessionUser, Ticket } from '@/lib/types';

export const customerRef = { id: 'u3', name: 'Acme Customer 1', email: 'cust1@acme.com', role: 'customer' as const };

export const sampleTicket: Ticket = {
  id: 't1',
  number: 1,
  title: 'Cannot log in',
  description: 'Password reset email never arrives',
  priority: 'high',
  status: 'open',
  assignee: null,
  createdBy: customerRef,
  createdAt: '2026-12-01T10:00:00.000Z',
  updatedAt: '2026-12-01T10:00:00.000Z',
};

export const makeUser = (role: SessionUser['role']): SessionUser => ({
  id: 'u1',
  name: 'Test User',
  email: 'test@example.com',
  role,
  tenantId: 'tenant1',
});