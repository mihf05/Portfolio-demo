import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { featuredProjects } from "@/lib/data"
import { ProjectCard } from "@/components/project-card"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function SelectedWork() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Projects, and what
                <br />
                <span className="italic">actually changed.</span>
              </>
            }
          />
          <Reveal delay={100}>
            <Link
              href="/work"
              className="link-underline inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              All projects
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 space-y-20">
          {featuredProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 60}>
              <ProjectCard project={project} featured={i === 0} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
