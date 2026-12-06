'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { registerSchema } from '@/lib/validation';
import { readServerError, toFieldErrors, type FieldErrors } from '@/lib/forms';
import { TextField } from '@/components/ui/text-field';
import { btnPrimary } from '@/components/ui/styles';

const empty = { companyName: '', name: '', email: '', password: '', confirmPassword: '' };

export function RegisterForm() {
  const router = useRouter();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const set = (key: keyof typeof empty) => (value: string) => setValues((v) => ({ ...v, [key]: value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    const parsed = registerSchema.safeParse(values);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error.issues));
      return;
    }
    setErrors({});

    setLoading(true);
    try {
      const { confirmPassword, ...payload } = parsed.data;
      void confirmPassword; // only used for the client-side check
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const err = readServerError(data);
        setServerError(err.message);
        setErrors(err.fields);
        return;
      }
      toast.success('Company created. Welcome to DeskFlow!');
      router.push('/dashboard');
      router.refresh();
    } catch {
      setServerError('Cannot reach the server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-xl font-semibold">Create your company</h1>

      {serverError && (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {serverError}
        </div>
      )}

      <TextField id="companyName" label="Company name" autoComplete="organization" value={values.companyName} onChange={set('companyName')} error={errors.companyName} />
      <TextField id="name" label="Your name" autoComplete="name" value={values.name} onChange={set('name')} error={errors.name} />
      <TextField id="email" label="Work email" type="email" autoComplete="email" value={values.email} onChange={set('email')} error={errors.email} />
      <TextField id="password" label="Password" type="password" autoComplete="new-password" value={values.password} onChange={set('password')} error={errors.password} />
      <TextField id="confirmPassword" label="Repeat password" type="password" autoComplete="new-password" value={values.confirmPassword} onChange={set('confirmPassword')} error={errors.confirmPassword} />

      <button type="submit" disabled={loading} className={`${btnPrimary} w-full`}>
        {loading ? 'Creating...' : 'Create company'}
      </button>
    </form>
  );
}