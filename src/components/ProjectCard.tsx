import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

/** One project on the home page. Every project uses this same row: cover, name, what it is, one line. */
export default function ProjectCard({ project, priority = false }: { project: Project; priority?: boolean }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid grid-cols-1 gap-x-12 gap-y-5 border-t border-rule py-10 sm:py-12 lg:grid-cols-[1.15fr_1fr] lg:items-center"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] bg-canvas ring-1 ring-rule transition-shadow duration-200 group-hover:ring-2 group-hover:ring-select">
        <Image
          src={project.image}
          alt={`${project.title} cover`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 92vw"
          className="object-cover"
        />
      </div>
      <div>
        <h3 className="text-[26px] leading-tight font-semibold tracking-[-0.02em] text-graphite group-hover:text-select lg:text-[32px]">
          {project.title}
        </h3>
        <p className="mt-2 text-[15px] text-graphite-soft">
          {project.category}, {project.role === "Solo" ? "solo" : "team"}
        </p>
        <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.55] text-graphite-soft">{project.description}</p>
      </div>
    </Link>
  );
}
