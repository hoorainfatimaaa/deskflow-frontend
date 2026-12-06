'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { btnSecondary } from './ui/styles';

export function LogoutButton() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await fetch('/api/auth/logout', { method: 'POST' }).catch(() => null);
    queryClient.clear(); // drop cached tickets of the previous user
    toast.success('Signed out');
    router.push('/login');
    router.refresh();
  }

  return (
    <button type="button" onClick={logout} disabled={busy} className={btnSecondary}>
      {busy ? 'Signing out...' : 'Log out'}
    </button>
  );
}