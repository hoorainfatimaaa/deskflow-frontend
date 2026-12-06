import { cache } from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { ACCESS_COOKIE } from './constants';
import { backendFetch } from './backend';
import type { Role, SessionUser } from './types';

export async function getToken() {
  return (await cookies()).get(ACCESS_COOKIE)?.value;
}

// The API verifies the token, so this is a real server-side session check.
// cache() means it runs once per request even if several components call it.
export const getSession = cache(async (): Promise<SessionUser | null> => {
  const token = await getToken();
  if (!token) return null;
  try {
    const res = await backendFetch('/auth/me', { token, cache: 'no-store' });
    if (!res.ok) return null;
    const { user } = await res.json();
    return user as SessionUser;
  } catch {
    return null;
  }
});

export async function requireSession() {
  const user = await getSession();
  if (!user) redirect('/login');
  return user;
}

// Used by admin-only pages (batch 4)
export async function requireRole(...roles: Role[]) {
  const user = await requireSession();
  return { user, allowed: roles.includes(user.role) };
}