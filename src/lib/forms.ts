export type FieldErrors = Record<string, string>;

export function toFieldErrors(
  issues: ReadonlyArray<{ path: ReadonlyArray<PropertyKey>; message: string }>
): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of issues) {
    const key = String(issue.path[0] ?? '');
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

// Reads the API's standard error format: { error: { code, message, details } }
export function readServerError(data: unknown, fallback = 'Something went wrong. Please try again.') {
  const err = (data as { error?: { code?: string; message?: string; details?: unknown } } | null)?.error;
  const fields: FieldErrors = {};
  if (err?.code === 'VALIDATION_ERROR' && Array.isArray(err.details)) {
    for (const d of err.details as { path?: string; message?: string }[]) {
      if (d.path && d.message && !fields[d.path]) fields[d.path] = d.message;
    }
  }
  return { message: err?.message ?? fallback, fields };
}