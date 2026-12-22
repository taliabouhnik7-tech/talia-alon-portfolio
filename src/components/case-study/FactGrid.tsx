export type Fact = {
  label: string;
  description: string;
};

/** Short labelled notes, set as a ruled two-column list rather than boxes. */
export default function FactGrid({ facts }: { facts: Fact[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
      {facts.map((fact) => (
        <div key={fact.label} className="border-t border-rule py-5">
          <dt className="text-[16px] font-semibold text-graphite">{fact.label}</dt>
          <dd className="mt-1.5 text-[16px] leading-[1.6] text-graphite-soft sm:text-[17px]">{fact.description}</dd>
        </div>
      ))}
    </dl>
  );
}
