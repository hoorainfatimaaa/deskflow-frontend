export type Role = 'admin' | 'agent' | 'customer';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  tenantId: string;
}

export interface Plan {
  id: string;
  name: string;
  priceMonthly: number;
  currency: string;
  highlighted: boolean;
  features: string[];
}
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high';

export interface UserRef {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Ticket {
  id: string;
  number: number;
  title: string;
  description: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignee: UserRef | null;
  createdBy: UserRef;
  createdAt: string;
  updatedAt: string;
}

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PageMeta;
}

export interface Stats {
  open: number;
  in_progress: number;
  resolved: number;
  closed: number;
  total: number;
}
export interface Comment {
  id: string;
  ticketId: string;
  authorId: UserRef;
  body: string;
  createdAt: string;
}

export interface ManagedUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  isActive: boolean;
  createdAt: string;
}