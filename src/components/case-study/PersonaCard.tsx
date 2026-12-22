export default function PersonaCard({ name, meta, description }: { name: string; meta?: string; description: string }) {
  return (
    <div className="rounded-[12px] bg-canvas p-6 sm:p-8">
      <h3 className="text-[24px] font-semibold tracking-[-0.02em] text-graphite">{name}</h3>
      {meta ? <p className="mt-1 text-[15px] text-graphite-soft">{meta}</p> : null}
      <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.6] text-graphite-soft">{description}</p>
    </div>
  );
}
