'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { loginSchema } from '@/lib/validation';
import { readServerError, toFieldErrors, type FieldErrors } from '@/lib/forms';
import { TextField } from '@/components/ui/text-field';
import { btnPrimary } from '@/components/ui/styles';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError(null);

    // client-side validation with zod
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error.issues));
      return;
    }
    setErrors({});

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        const err = readServerError(data);
        setServerError(err.message); // server error shown inline
        setErrors(err.fields);
        return;
      }
      toast.success('Welcome back');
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
      <h1 className="text-xl font-semibold">Log in</h1>

      {serverError && (
        <div role="alert" className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {serverError}
        </div>
      )}

      <TextField id="email" label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} error={errors.email} />
      <TextField id="password" label="Password" type="password" autoComplete="current-password" value={password} onChange={setPassword} error={errors.password} />

      <button type="submit" disabled={loading} className={`${btnPrimary} w-full`}>
        {loading ? 'Signing in...' : 'Log in'}
      </button>
    </form>
  );
}