import ProjectCard from "@/components/ProjectCard";
import { projects, WORK_ORDER } from "@/data/projects";

export default function WorkGrid() {
  const list = WORK_ORDER.map((slug) => projects.find((p) => p.slug === slug)!);

  return (
    <section id="work" className="mx-auto w-full max-w-[1200px] scroll-mt-16 px-5 pb-20 sm:px-8 sm:pb-28">
      <h2 className="pb-8 text-[28px] font-semibold tracking-[-0.025em] text-graphite">Selected work</h2>

      <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24">
        {list.map((project, i) => (
          <ProjectCard key={project.slug} project={project} priority={i === 0} />
        ))}
      </div>

      <p className="mt-16 text-[15px] lg:mt-24 text-graphite-soft">
        More of my work is on{" "}
        <a href="https://www.behance.net/5dec536b" target="_blank" rel="noreferrer" className="text-graphite underline decoration-graphite/30 underline-offset-4 hover:text-select">
          Behance
        </a>
        .
      </p>
    </section>
  );
}
