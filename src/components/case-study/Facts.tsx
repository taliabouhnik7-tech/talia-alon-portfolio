/** The short facts row under a case study cover: role, platform, tools and so on. */
export default function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-10 gap-y-4 border-y border-rule py-6 sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.label} className="grid grid-cols-[88px_1fr] gap-3 text-[15px] leading-[1.5]">
          <dt className="text-graphite-soft">{it.label}</dt>
          <dd className="text-graphite">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
