import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { backendFetch } from '@/lib/backend';
import { ACCESS_COOKIE, REFRESH_COOKIE } from '@/lib/constants';
import { accessOptions, refreshOptions } from '@/lib/cookies';

const notSignedIn = () =>
  NextResponse.json({ error: { code: 'UNAUTHORIZED', message: 'Not signed in' } }, { status: 401 });

export async function POST() {
  const store = await cookies();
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
  return NextResponse.json({ ok: true });
}