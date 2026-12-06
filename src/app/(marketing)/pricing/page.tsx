import type { Metadata } from 'next';
import Link from 'next/link';
import { API } from '@/lib/constants';
import type { Plan } from '@/lib/types';
import { btnPrimary, btnSecondary, card } from '@/components/ui/styles';

export const metadata: Metadata = { title: 'Pricing' };

// ISR: the page is generated once, then rebuilt in the background at most every 120 seconds
export const revalidate = 120;

// Used only if the API cannot be reached while the page is generated
const FALLBACK: Plan[] = [
  { id: 'free', name: 'Free', priceMonthly: 0, currency: 'USD', highlighted: false, features: ['Up to 3 agents', '100 tickets per month'] },
  { id: 'pro', name: 'Pro', priceMonthly: 29, currency: 'USD', highlighted: true, features: ['Up to 25 agents', 'Unlimited tickets'] },
  { id: 'enterprise', name: 'Enterprise', priceMonthly: 99, currency: 'USD', highlighted: false, features: ['Unlimited agents', 'Dedicated support'] },
];

async function getPlans(): Promise<Plan[]> {
  try {
    const res = await fetch(`${API}/plans`, { next: { revalidate: 120 } });
    if (!res.ok) throw new Error('plans request failed');
    return (await res.json()).plans as Plan[];
  } catch {
    return FALLBACK;
  }
}

export default async function PricingPage() {
  const plans = await getPlans();
  const generatedAt = new Date().toUTCString();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-center text-3xl font-bold">Simple pricing for every team</h1>
      <p className="mt-3 text-center text-slate-600 dark:text-slate-300">Start free, upgrade when you grow.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`${card} flex flex-col ${plan.highlighted ? 'ring-2 ring-indigo-500' : ''}`}
          >
            <h2 className="text-xl font-semibold">{plan.name}</h2>
            <p className="mt-4">
              <span className="text-4xl font-bold">${plan.priceMonthly}</span>
              <span className="text-slate-500 dark:text-slate-400"> / month</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2 text-sm">
              {plan.features.map((f) => (
                <li key={f}>&#10003; {f}</li>
              ))}
            </ul>
            <Link href="/register" className={`mt-8 ${plan.highlighted ? btnPrimary : btnSecondary}`}>
              Choose {plan.name}
            </Link>
          </div>
        ))}
      </div>

      <p className="mt-10 text-center text-xs text-slate-500 dark:text-slate-400">
        Page generated at {generatedAt} (refreshed at most every 120 seconds)
      </p>
    </section>
  );
}