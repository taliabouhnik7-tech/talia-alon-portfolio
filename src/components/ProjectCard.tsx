import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

/** One project on the home page. Every project uses this same row: cover, name, what it is, one line. */
export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid grid-cols-1 gap-x-14 gap-y-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-stretch"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-canvas ring-1 ring-rule transition-shadow duration-200 group-hover:ring-2 group-hover:ring-select">
        <Image
          src={project.image}
          alt={`${project.title} cover`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 42vw, 92vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col lg:justify-between lg:py-1">
        <div>
        <h3 className="text-[26px] leading-[1.1] font-semibold tracking-[-0.025em] text-graphite group-hover:text-select lg:text-[40px]">
          {project.title}
        </h3>
        <p className="mt-2 text-[15px] text-graphite-soft lg:mt-3 lg:text-[16px]">
          {project.category}, {project.role === "Solo" ? "solo" : "team"}
        </p>
        <p className="mt-4 max-w-[46ch] text-[17px] leading-[1.55] text-graphite-soft lg:mt-6 lg:text-[20px] lg:leading-[1.5]">{project.description}</p>
        </div>
        <span className="mt-5 text-[15px] font-medium text-graphite underline decoration-graphite/30 underline-offset-4 group-hover:text-select group-hover:decoration-select lg:mt-0 lg:text-[16px]">
          View case study
        </span>
      </div>
    </Link>
  );
}
