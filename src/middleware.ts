import { NextResponse, type NextRequest } from 'next/server';
import { ACCESS_COOKIE, REFRESH_COOKIE, API } from '@/lib/constants';
import { accessOptions, refreshOptions } from '@/lib/cookies';

function toLogin(req: NextRequest) {
  const res = NextResponse.redirect(new URL('/login', req.url));
  res.cookies.delete(ACCESS_COOKIE);
  res.cookies.delete(REFRESH_COOKIE);
  return res;
}

export async function middleware(req: NextRequest) {
  // Access cookie present: let the request through (pages still verify it on the server)
  if (req.cookies.get(ACCESS_COOKIE)?.value) return NextResponse.next();

  // Access cookie expired: try to refresh once, otherwise send to login
  const refreshToken = req.cookies.get(REFRESH_COOKIE)?.value;
  if (!refreshToken) return toLogin(req);

  try {
    const r = await fetch(`${API}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    });
    if (!r.ok) return toLogin(req);
    const data = await r.json();

    // make the new tokens visible to the pages rendered in this same request
    req.cookies.set(ACCESS_COOKIE, data.accessToken);
    req.cookies.set(REFRESH_COOKIE, data.refreshToken);
    const res = NextResponse.next({ request: { headers: req.headers } });
    res.cookies.set(ACCESS_COOKIE, data.accessToken, accessOptions);
    res.cookies.set(REFRESH_COOKIE, data.refreshToken, refreshOptions);
    return res;
  } catch {
    return toLogin(req);
  }
}

export const config = {
  matcher: ['/dashboard/:path*', '/tickets/:path*', '/admin/:path*'],
};