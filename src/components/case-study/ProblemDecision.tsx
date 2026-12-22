/**
 * One design decision: its name on the left, the problem and what I did
 * about it on the right, and the screen that shows it underneath.
 */
export default function ProblemDecision({
  title,
  problem,
  decision,
  why,
  labels = ["Problem.", "Decision.", "Why."],
  children,
}: {
  title: string;
  problem: string;
  decision: string;
  why?: string;
  /** The three lead-in words. A redesign uses the default; a product built from scratch says what the first version was. */
  labels?: [string, string, string];
  children?: React.ReactNode;
}) {
  const row = "text-[16px] leading-[1.6] text-graphite-soft sm:text-[17px]";
  const label = "font-semibold text-graphite";
  return (
    <div className="border-t border-rule pt-6">
      <div className="grid gap-x-10 gap-y-3 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
        <h3 className="text-[20px] leading-[1.25] font-semibold tracking-[-0.02em] text-graphite sm:text-[22px]">{title}</h3>
        <div className="space-y-3">
          <p className={row}>
            <span className={label}>{labels[0]} </span>
            {problem}
          </p>
          <p className={row}>
            <span className={label}>{labels[1]} </span>
            {decision}
          </p>
          {why ? (
            <p className={row}>
              <span className={label}>{labels[2]} </span>
              {why}
            </p>
          ) : null}
        </div>
      </div>
      {children ? <div className="mt-6">{children}</div> : null}
    </div>
  );
}
