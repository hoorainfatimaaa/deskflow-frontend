import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { backendFetch } from './backend';
import { ACCESS_COOKIE, REFRESH_COOKIE } from './constants';
import { accessOptions, refreshOptions } from './cookies';

const unavailable = () =>
  NextResponse.json(
    { error: { code: 'BACKEND_UNAVAILABLE', message: 'The server is not reachable. Please try again later.' } },
    { status: 502 }
  );

// Shared by login and register: call the API, then store the tokens in httpOnly cookies
export async function forwardAuth(path: '/auth/login' | '/auth/register', req: Request) {
  const body = await req.json().catch(() => ({}));

  let res: Response;
  try {
    res = await backendFetch(path, { method: 'POST', body: JSON.stringify(body), cache: 'no-store' });
  } catch {
    return unavailable();
  }

  const data = await res.json().catch(() => null);

  if (!res.ok) {
    const headers: Record<string, string> = {};
    const retry = res.headers.get('retry-after');
    if (retry) headers['Retry-After'] = retry;
    return NextResponse.json(
      data ?? { error: { code: 'ERROR', message: 'Request failed' } },
      { status: res.status, headers }
    );
  }

  const store = await cookies();
  store.set(ACCESS_COOKIE, data.accessToken, accessOptions);
  store.set(REFRESH_COOKIE, data.refreshToken, refreshOptions);
  return NextResponse.json({ user: data.user });
}