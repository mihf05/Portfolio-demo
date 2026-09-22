import Link from "next/link"
import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function Hero() {
  const { personal } = siteData

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 md:pt-48 md:pb-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-end gap-14 md:grid-cols-[1.35fr_0.65fr]">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs text-muted-foreground">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {personal.availability}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-8 text-[clamp(2.75rem,8vw,6.5rem)]">
                Calm interfaces
                <br />
                for products that
                <br />
                <span className="italic text-accent">refuse to be boring.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">{personal.intro}</p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
                >
                  See selected work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground/40"
                >
                  Start a project
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={260} className="hidden md:block">
            <figure className="relative">
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={personal.avatar}
                  alt={`Portrait of ${personal.name}`}
                  width={800}
                  height={1000}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                {personal.name}
                <br />
                {personal.location}
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal delay={320}>
          <div className="mt-20 flex items-center gap-3 text-muted-foreground md:mt-28">
            <ArrowDown className="h-4 w-4" />
            <span className="eyebrow">Selected work below</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
