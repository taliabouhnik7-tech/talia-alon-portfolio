import Link from "next/link";
import BackLink from "@/components/BackLink";
import { projects, WORK_ORDER } from "@/data/projects";

/** Closes a case study with the way onward: the next project in the home page order. */
export default function NextProject({ current }: { current: string }) {
  const i = WORK_ORDER.indexOf(current);
  const next = projects.find((p) => p.slug === WORK_ORDER[(i + 1) % WORK_ORDER.length]);
  if (!next) return null;
  return (
    <nav aria-label="More work" className="mx-auto max-w-4xl px-5 pb-16 sm:px-8 sm:pb-24">
      <div className="flex flex-col gap-4 border-t border-rule pt-8 sm:flex-row sm:items-end sm:justify-between">
        <Link href={`/work/${next.slug}`} className="group">
          <span className="block text-[15px] text-graphite-soft">Next project</span>
          <span className="mt-1 block text-[26px] leading-tight font-semibold tracking-[-0.02em] text-graphite group-hover:text-select sm:text-[32px]">
            {next.title}
          </span>
        </Link>
        <BackLink className="text-[15px] text-graphite-soft underline decoration-graphite/20 underline-offset-4 hover:text-graphite">
          Back to all work
        </BackLink>
      </div>
    </nav>
  );
}
