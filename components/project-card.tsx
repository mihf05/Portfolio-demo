import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/lib/data"
import { cn } from "@/lib/utils"

type ProjectCardProps = {
  project: Project
  /** First card gets a wider crop on large screens. */
  featured?: boolean
  index?: number
}

export function ProjectCard({ project, featured = false, index }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block"
      aria-label={`${project.client}: ${project.title}`}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border bg-surface",
          featured ? "aspect-[16/10]" : "aspect-[4/3]",
        )}
      >
        <Image
          src={project.cover}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 900px"
          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-5 right-5 inline-flex translate-y-3 items-center gap-1.5 rounded-full bg-background px-4 py-2 text-xs font-medium opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          View case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="eyebrow">
            {typeof index === "number" ? `${String(index + 1).padStart(2, "0")} · ` : ""}
            {project.client} · {project.year}
          </p>
          <h3 className="display mt-2 text-2xl transition-colors group-hover:text-accent sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        </div>
        <ArrowUpRight className="mt-1 hidden h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground sm:block" />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-border px-3 py-1 font-mono text-[0.6875rem] text-muted-foreground">
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
