'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { backendFetch } from '@/lib/backend';
import { getToken } from '@/lib/session';
import { createTicketSchema } from '@/lib/validation';
import { readServerError, toFieldErrors } from '@/lib/forms';
import { emptyValues, type CreateTicketState } from '@/lib/ticket-form';

export async function createTicketAction(_prev: CreateTicketState, formData: FormData): Promise<CreateTicketState> {
  const values = {
    title: String(formData.get('title') ?? ''),
    description: String(formData.get('description') ?? ''),
    priority: String(formData.get('priority') ?? 'medium'),
  };
  const nonce = Date.now();

  // 1) validate on the server (never trust the browser)
  const parsed = createTicketSchema.safeParse(values);
  if (!parsed.success) {
    return { status: 'error', message: null, fieldErrors: toFieldErrors(parsed.error.issues), values, ticketNumber: null, nonce };
  }

  // 2) session check on the server
  const token = await getToken();
  if (!token) redirect('/login');

  // 3) call the API with the token from the httpOnly cookie
  let res: Response;
  try {
    res = await backendFetch('/tickets', { method: 'POST', token, body: JSON.stringify(parsed.data), cache: 'no-store' });
  } catch {
    return { status: 'error', message: 'The server is not reachable. Please try again.', fieldErrors: {}, values, ticketNumber: null, nonce };
  }
  if (res.status === 401) redirect('/login');

  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = readServerError(data);
    return { status: 'error', message: err.message, fieldErrors: err.fields, values, ticketNumber: null, nonce };
  }

  // 4) the SSR dashboard must show the new ticket next time it is opened
  revalidatePath('/dashboard');

  return { status: 'success', message: null, fieldErrors: {}, values: emptyValues, ticketNumber: data.ticket.number, nonce };
}