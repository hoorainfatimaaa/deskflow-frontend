const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

export const STATUS_LABELS = {
  open: 'Open',
  in_progress: 'In progress',
  resolved: 'Resolved',
  closed: 'Closed',
} as const;

export const PRIORITY_LABELS = { low: 'Low', medium: 'Medium', high: 'High' } as const;