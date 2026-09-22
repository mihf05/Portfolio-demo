import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"

export function AboutStrip() {
  const { personal, stats } = siteData

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src={personal.avatar}
                alt={`Portrait of ${personal.name}`}
                width={800}
                height={1000}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow">About</p>
              <p className="display mt-4 text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.15]">
                I am a designer who ships, working somewhere between the{" "}
                <span className="italic text-accent">studio and the repository.</span>
              </p>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-muted-foreground">
                {personal.bio.slice(0, 2).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={140}>
              <Link
                href="/about"
                className="link-underline mt-8 inline-flex items-center gap-1.5 text-sm font-medium hover:text-accent"
              >
                More about how I work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>

            <Reveal delay={200}>
              <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-border pt-10 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="display text-4xl">
                      {stat.value}
                      <span className="text-accent">{stat.suffix}</span>
                    </dt>
                    <dd className="mt-2 text-xs leading-relaxed text-muted-foreground">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
