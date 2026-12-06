import type { FieldErrors } from './forms';

export interface TicketFormValues {
  title: string;
  description: string;
  priority: string;
}

export interface CreateTicketState {
  status: 'idle' | 'success' | 'error';
  message: string | null;
  fieldErrors: FieldErrors;
  values: TicketFormValues;
  ticketNumber: number | null;
  nonce: number; // changes on every result so the client can react once per submit
}

export const emptyValues: TicketFormValues = { title: '', description: '', priority: 'medium' };

export const initialTicketState: CreateTicketState = {
  status: 'idle',
  message: null,
  fieldErrors: {},
  values: emptyValues,
  ticketNumber: null,
  nonce: 0,
};