/** The one sentence a case study should leave behind. */
export default function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <p className="max-w-[40ch] border-l-2 border-select pl-6 text-[22px] leading-[1.4] font-semibold tracking-[-0.02em] text-graphite sm:text-[26px]">
      {children}
    </p>
  );
}
