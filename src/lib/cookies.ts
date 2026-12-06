import { ACCESS_MAX_AGE, REFRESH_MAX_AGE } from './constants';

const base = {
  httpOnly: true, // JavaScript in the browser can never read these cookies
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax' as const, // blocks cross-site POSTs (CSRF)
  path: '/',
};

export const accessOptions = { ...base, maxAge: ACCESS_MAX_AGE };
export const refreshOptions = { ...base, maxAge: REFRESH_MAX_AGE };