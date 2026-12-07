const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

export const STATUS_LABELS = {
  open: 'Open',
  in_progress: 'In progress',
  resolved: 'Resolved',
  closed: 'Closed',
} as const;

export const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' } as const;
const dateTimeFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });

// Always UTC, so the server and the browser print the same text (no hydration mismatch)
export const formatDateTime = (iso: string) => `${dateTimeFormat.format(new Date(iso))} UTC`;