import type { ReactNode } from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ticketsQueryString, useTickets, type TicketFilters } from '@/hooks/use-tickets';
import { apiFetch } from '@/lib/api-client';
import { sampleTicket } from './fixtures';

jest.mock('@/lib/api-client');
const mockedApiFetch = jest.mocked(apiFetch);

const filters: TicketFilters = { page: 1, limit: 4, status: 'open', priority: '', search: '' };

function createWrapper() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  };
}

beforeEach(() => mockedApiFetch.mockReset());

describe('useTickets', () => {
  it('builds the query string only from the filters that are set', () => {
    expect(ticketsQueryString(filters)).toBe('page=1&limit=4&status=open');
    expect(ticketsQueryString({ ...filters, status: '', search: 'invoice' })).toBe('page=1&limit=4&search=invoice');
  });

  it('loads tickets from the mocked API', async () => {
    mockedApiFetch.mockResolvedValue({
      data: [sampleTicket],
      meta: { page: 1, limit: 4, total: 1, totalPages: 1 },
    });

    const { result } = renderHook(() => useTickets(filters), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(mockedApiFetch).toHaveBeenCalledWith('/tickets?page=1&limit=4&status=open');
    expect(result.current.data?.data[0].title).toBe('Cannot log in');
  });

  it('reports an error when the API call fails', async () => {
    mockedApiFetch.mockRejectedValue(new Error('Network down'));

    const { result } = renderHook(() => useTickets(filters), { wrapper: createWrapper() });
    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.error?.message).toBe('Network down');
  });
});