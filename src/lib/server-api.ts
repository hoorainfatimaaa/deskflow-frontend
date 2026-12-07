import { redirect } from 'next/navigation';
import { backendFetch } from './backend';
import { getToken } from './session';

// Server-side API call for server components: the token comes from the httpOnly cookie
export async function serverApi<T>(path: string): Promise<T> {
  const token = await getToken();
  if (!token) redirect('/login');

  const res = await backendFetch(path, { token, cache: 'no-store' });
  if (res.status === 401) redirect('/login');
  if (!res.ok) throw new Error(`API request failed with status ${res.status}`);
  return (await res.json()) as T;
}
// Like serverApi, but a 404 returns null so the page can call notFound()
export async function serverApiMaybe<T>(path: string): Promise<T | null> {
  const token = await getToken();
  if (!token) redirect('/login');

  const res = await backendFetch(path, { token, cache: 'no-store' });
  if (res.status === 401) redirect('/login');
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API request failed with status ${res.status}`);
  return (await res.json()) as T;
}