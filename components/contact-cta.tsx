import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function ContactCTA() {
  const { personal } = siteData

  return (
    <section className="border-t border-border bg-foreground text-background">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal>
          <p className="eyebrow text-background/60">Next step</p>
          <h2 className="display mt-5 text-[clamp(2.5rem,7vw,5.5rem)]">
            Have something
            <br />
            worth building?
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-background px-7 py-4 text-sm font-medium text-foreground transition-opacity hover:opacity-85"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={`mailto:${personal.email}`}
              className="link-underline font-mono text-sm text-background/70 hover:text-background"
            >
              {personal.email}
            </Link>
          </div>
        </Reveal>

        <Reveal delay={160}>
          <dl className="mt-20 grid gap-8 border-t border-background/20 pt-10 sm:grid-cols-3">
            <div>
              <dt className="eyebrow text-background/50">Availability</dt>
              <dd className="mt-2 text-sm">{personal.availability}</dd>
            </div>
            <div>
              <dt className="eyebrow text-background/50">Based in</dt>
              <dd className="mt-2 text-sm">{personal.location}</dd>
            </div>
            <div>
              <dt className="eyebrow text-background/50">Typical reply</dt>
              <dd className="mt-2 text-sm">Within one working day</dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
