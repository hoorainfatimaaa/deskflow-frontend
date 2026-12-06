import Link from 'next/link';
import { btnPrimary, btnSecondary, card } from '@/components/ui/styles';

const features = [
  { title: 'One inbox per company', text: 'Every company gets its own private workspace. Data of one tenant never mixes with another.' },
  { title: 'Real-time updates', text: 'New tickets and status changes appear for your whole team instantly, without refreshing.' },
  { title: 'Clear workflows', text: 'Tickets move from open to in progress, resolved and closed, with rules that prevent mistakes.' },
];

export default function LandingPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Customer support that keeps every company&apos;s data separate
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          DeskFlow gives your admins, agents and customers one place to manage support tickets, with live updates
          and role-based access.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/register" className={btnPrimary}>Create your company</Link>
          <Link href="/pricing" className={btnSecondary}>See pricing</Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-4 pb-20 md:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className={card}>
            <h2 className="text-lg font-semibold">{f.title}</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{f.text}</p>
          </div>
        ))}
      </section>
    </>
  );
}