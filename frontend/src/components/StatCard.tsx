interface StatCardProps {
  title: string;
  value: number;
  color: string;
}

export default function StatCard({
  title,
  value,
  color,
}: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-800
                    bg-slate-900 p-6">

      <p className="text-sm text-slate-400">
        {title}
      </p>

      <p className={`mt-3 text-3xl font-bold ${color}`}>
        {value}
      </p>

    </div>
  );
}