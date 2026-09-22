import type { Metadata } from "next"
import { siteData } from "@/lib/data"
import { ProjectCard } from "@/components/project-card"
import { Reveal } from "@/components/reveal"
import { ContactCTA } from "@/components/contact-cta"

export const metadata: Metadata = {
  title: "Work",
  description: "Selected product design, brand and design engineering projects.",
}

export default function WorkPage() {
  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40 md:pt-48">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Work · {siteData.projects.length} projects</p>
            <h1 className="display mt-5 text-[clamp(2.75rem,8vw,6rem)]">
              Things I made
              <br />
              <span className="italic text-accent">with good people.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A decade of work, narrowed to the projects that still teach me something. Each one lists what changed, not
              just what it looked like.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-16 md:grid-cols-2 md:gap-x-8 md:gap-y-20">
            {siteData.projects.map((project, i) => (
              <Reveal key={project.slug} delay={(i % 2) * 70}>
                <ProjectCard project={project} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
