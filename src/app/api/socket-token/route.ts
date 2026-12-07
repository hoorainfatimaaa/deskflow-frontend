import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { backendFetch } from '@/lib/backend';
import { ACCESS_COOKIE, REFRESH_COOKIE } from '@/lib/constants';
import { accessOptions, refreshOptions } from '@/lib/cookies';

const noStore = { 'Cache-Control': 'no-store' };

const notSignedIn = () =>
  NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Not signed in' } }, { status: 401, headers: noStore });

// Gives the browser a short-lived access token for the Socket.IO handshake only.
export async function GET() {
  const store = await cookies();
  let token = store.get(ACCESS_COOKIE)?.value;

  // Access cookie expired: use the refresh cookie to get a new pair
  if (!token) {
    const refreshToken = store.get(REFRESH_COOKIE)?.value;
    if (!refreshToken) return notSignedIn();

    const res = await backendFetch('/auth/refresh', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
      cache: 'no-store',
    }).catch(() => null);

    if (!res || !res.ok) {
      store.delete(ACCESS_COOKIE);
      store.delete(REFRESH_COOKIE);
      return notSignedIn();
    }

    const data = await res.json();
    store.set(ACCESS_COOKIE, data.accessToken, accessOptions);
    store.set(REFRESH_COOKIE, data.refreshToken, refreshOptions);
    token = data.accessToken as string;
  }

  return NextResponse.json({ token }, { headers: noStore });
}