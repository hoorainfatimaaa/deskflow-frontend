import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api-client';
import type { Paginated, Ticket } from '@/lib/types';

export interface TicketFilters {
  page: number;
  limit: number;
  status: string;
  priority: string;
  search: string;
}

export function ticketsQueryString(f: TicketFilters) {
  const params = new URLSearchParams({ page: String(f.page), limit: String(f.limit) });
  if (f.status) params.set('status', f.status);
  if (f.priority) params.set('priority', f.priority);
  if (f.search) params.set('search', f.search);
  return params.toString();
}

// The filters are part of the query key, so every combination has its own cache entry
export function useTickets(filters: TicketFilters) {
  return useQuery({
    queryKey: ['tickets', filters],
    queryFn: () => apiFetch<Paginated<Ticket>>(`/tickets?${ticketsQueryString(filters)}`),
    placeholderData: keepPreviousData, // keeps the old page visible while the next one loads
  });
}