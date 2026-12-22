export default function TradeOff({ tension, resolution }: { tension: string; resolution: string }) {
  const row = "text-[16px] leading-[1.6] text-graphite-soft sm:text-[17px]";
  return (
    <div className="rounded-[12px] border border-dashed border-border-strong p-6 sm:p-8">
      <p className={row}>{tension}</p>
      <p className={`mt-3 ${row}`}>
        <span className="font-semibold text-graphite">What I did instead. </span>
        {resolution}
      </p>
    </div>
  );
}
