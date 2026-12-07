'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { toast } from 'sonner';
import { STATUS_LABELS } from '@/lib/format';
import type { Comment, Ticket } from '@/lib/types';

export type LiveStatus = 'connecting' | 'live' | 'offline';

const StatusContext = createContext<LiveStatus>('connecting');
export const useLiveStatus = () => useContext(StatusContext);

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? 'http://localhost:3000';

export function SocketProvider({ userId, children }: { userId: string; children: ReactNode }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<LiveStatus>('connecting');

  // Refs, so route changes do not tear down and recreate the connection
  const pathRef = useRef(pathname);
  const routerRef = useRef(router);
  useEffect(() => {
    pathRef.current = pathname;
    routerRef.current = router;
  }, [pathname, router]);

  useEffect(() => {
    let firstConnect = true;
    let dashboardTimer: ReturnType<typeof setTimeout> | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;

    // The SSR dashboard is re-rendered on the server when something changes
    const refreshDashboard = () => {
      if (pathRef.current !== '/dashboard') return;
      clearTimeout(dashboardTimer);
      dashboardTimer = setTimeout(() => routerRef.current.refresh(), 300);
    };

    const socket = io(SOCKET_URL, {
      // A function: a fresh token is fetched on every connect and reconnect
      auth: (cb) => {
        fetch('/api/socket-token', { cache: 'no-store' })
          .then((r) => (r.ok ? r.json() : Promise.reject(new Error('no token'))))
          .then((d) => cb({ token: d.token }))
          .catch(() => cb({ token: '' }));
      },
    });

    socket.on('connect', () => {
      setStatus('live');
      if (!firstConnect) {
        // Events sent while we were offline are lost, so reload everything
        queryClient.invalidateQueries();
        refreshDashboard();
        toast.success('Live updates reconnected');
      }
      firstConnect = false;
    });

    socket.on('disconnect', () => setStatus('offline'));

    socket.on('connect_error', () => {
      setStatus('offline');
      // If the server rejected the token, socket.io does not retry by itself
      if (!socket.active) {
        clearTimeout(retryTimer);
        retryTimer = setTimeout(() => socket.connect(), 3000);
      }
    });

    socket.on('ticket:created', ({ ticket }: { ticket: Ticket }) => {
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      refreshDashboard();
      if (ticket.createdBy?.id !== userId) {
        toast.info(`New ticket #${ticket.number}: ${ticket.title}`);
      }
    });

    socket.on('ticket:updated', ({ ticket }: { ticket: Ticket }) => {
      // Update the open detail page directly, without a request
      if (queryClient.getQueryData(['ticket', ticket.id])) {
        queryClient.setQueryData(['ticket', ticket.id], ticket);
      }
      queryClient.invalidateQueries({ queryKey: ['tickets'] });
      refreshDashboard();
      if (pathRef.current !== `/tickets/${ticket.id}`) {
        toast.info(`Ticket #${ticket.number} is now ${STATUS_LABELS[ticket.status]}`);
      }
    });

    socket.on('comment:added', ({ ticketId, comment }: { ticketId: string; comment: Comment }) => {
      queryClient.setQueryData<Comment[]>(['comments', ticketId], (old) =>
        old ? (old.some((c) => c.id === comment.id) ? old : [...old, comment]) : old
      );
      if (comment.authorId?.id !== userId && pathRef.current !== `/tickets/${ticketId}`) {
        toast.info('New comment on a ticket');
      }
    });

    return () => {
      clearTimeout(dashboardTimer);
      clearTimeout(retryTimer);
      socket.removeAllListeners();
      socket.disconnect();
    };
  }, [userId, queryClient]);

  return <StatusContext.Provider value={status}>{children}</StatusContext.Provider>;
}