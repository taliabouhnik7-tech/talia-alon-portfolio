export type Stat = {
  value: string;
  label: string;
};

export default function StatGrid({ stats }: { stats: Stat[] }) {
  const cols = stats.length === 2 ? "sm:grid-cols-2" : stats.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-4";
  return (
    <dl className={`grid grid-cols-2 gap-x-8 ${cols}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-rule py-5">
          <dt className="mt-2 text-[15px] leading-snug text-graphite-soft">{stat.label}</dt>
          <dd className="text-[34px] leading-none font-semibold tracking-[-0.03em] text-graphite">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
