import BackLink from "@/components/BackLink";

export default function CaseStudyHeader({
  meta,
  title,
  subtitle,
  intro,
}: {
  meta: string;
  title: string;
  subtitle?: string;
  intro: string;
}) {
  return (
    <div className="mx-auto max-w-4xl px-5 pt-10 sm:px-8 sm:pt-14">
      <BackLink className="text-[15px] text-graphite-soft underline decoration-graphite/20 underline-offset-4 transition-colors hover:text-graphite">
        Back to all work
      </BackLink>
      <p className="mt-10 text-[15px] text-graphite-soft">{meta}</p>
      <h1 className="mt-3 text-[40px] leading-[1.02] font-semibold tracking-[-0.035em] text-graphite sm:text-[60px]">
        {title}
      </h1>
      {subtitle ? (
        <p className="mt-3 text-[22px] leading-snug tracking-[-0.015em] text-graphite-soft sm:text-[26px]">{subtitle}</p>
      ) : null}
      <p className="mt-6 max-w-[60ch] text-[18px] leading-[1.6] text-graphite sm:text-[20px]">{intro}</p>
    </div>
  );
}
