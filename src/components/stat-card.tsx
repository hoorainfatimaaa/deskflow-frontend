import { card } from './ui/styles';

export function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className={card}>
      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-2 text-3xl font-bold">{value}</p>
    </div>
  );
}