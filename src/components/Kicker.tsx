/** Section heading inside a case study. */
export default function Kicker({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-5 text-[26px] leading-tight font-semibold tracking-[-0.025em] text-graphite sm:text-[30px]">{children}</h2>;
}
