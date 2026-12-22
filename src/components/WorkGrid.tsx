import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { projects, WORK_ORDER } from "@/data/projects";

export default function WorkGrid() {
  const list = WORK_ORDER.map((slug) => projects.find((p) => p.slug === slug)!);
  const [lead, ...rest] = list;

  return (
    <section id="work" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-5 pb-20 sm:px-8 sm:pb-28">
      <h2 className="border-t border-rule pt-8 text-[28px] font-semibold tracking-[-0.025em] text-graphite">
        Selected work
      </h2>

      <div className="mt-8">
        <ProjectCard project={lead} lead />
      </div>

      <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2">
        {rest.map((project) => (
          <ProjectCard key={project.slug} project={project} large />
        ))}
      </div>

      <p className="mt-16 border-t border-rule pt-6 text-[15px] text-graphite-soft">
        I also do brand identity. See the{" "}
        <Link href="/work/omaka" className="text-graphite underline decoration-graphite/30 underline-offset-4 hover:text-select">
          OMAKA brand book
        </Link>
        .
      </p>
    </section>
  );
}
