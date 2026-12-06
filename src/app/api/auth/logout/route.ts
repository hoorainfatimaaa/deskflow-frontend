import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { backendFetch } from '@/lib/backend';
import { ACCESS_COOKIE, REFRESH_COOKIE } from '@/lib/constants';

export async function POST() {
  const store = await cookies();
  const refreshToken = store.get(REFRESH_COOKIE)?.value;

  // revoke the refresh token on the API; ignore errors (it may already be expired)
  if (refreshToken) {
    await backendFetch('/auth/logout', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    }).catch(() => null);
  }

  store.delete(ACCESS_COOKIE);
  store.delete(REFRESH_COOKIE);
  return new NextResponse(null, { status: 204 });
}