export default function KpiCard({
  title,
  value,
  color,
}: {
  title: string;
  value: any;
  color: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:border-blue-500/40">
      <div
        className={`absolute top-0 left-0 h-1 w-full ${color}`}
      />

      <p className="text-sm text-slate-500 dark:text-slate-400">
        {title}
      </p>

      <h3 className="text-3xl font-bold mt-2">
        {value}
      </h3>
    </div>
  );
}