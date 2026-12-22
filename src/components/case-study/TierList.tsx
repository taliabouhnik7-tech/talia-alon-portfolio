export type Tier = {
  label: string;
  items: string[];
};

export default function TierList({ tiers }: { tiers: Tier[] }) {
  return (
    <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-3">
      {tiers.map((tier) => (
        <div key={tier.label} className="border-t border-rule py-5">
          <p className="text-[16px] font-semibold text-graphite">{tier.label}</p>
          <ul className="mt-3 space-y-1.5 text-[16px] leading-[1.5] text-graphite-soft">
            {tier.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
