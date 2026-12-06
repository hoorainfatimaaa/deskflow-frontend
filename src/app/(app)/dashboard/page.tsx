import { requireSession } from '@/lib/session';

export default async function DashboardPage() {
  const user = await requireSession(); // each page checks the session itself
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        You are signed in as <strong>{user.role}</strong>.
      </p>
    </div>
  );
}