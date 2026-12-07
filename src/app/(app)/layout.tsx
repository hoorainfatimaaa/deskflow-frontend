import type { ReactNode } from 'react';
import { AppShell } from '@/components/app-shell';
import { SocketProvider } from '@/components/live/socket-provider';
import { requireSession } from '@/lib/session';

export default async function AppLayout({ children }: { children: ReactNode }) {
  const user = await requireSession();
  return (
    <SocketProvider userId={user.id}>
      <AppShell user={user}>{children}</AppShell>
    </SocketProvider>
  );
}