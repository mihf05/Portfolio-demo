import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Marquee } from "@/components/marquee"
import { ContactCTA } from "@/components/contact-cta"

export const metadata: Metadata = {
  title: "About",
  description: siteData.personal.tagline,
}

export default function AboutPage() {
  const { personal, experience, stats, faqs } = siteData

  return (
    <>
      <section className="pt-32 pb-20 sm:pt-40 md:pt-48">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">About</p>
            <h1 className="display mt-5 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)]">
              Designer, developer,
              <br />
              <span className="italic text-accent">professional question-asker.</span>
            </h1>
          </Reveal>

          <div className="mt-16 grid gap-14 md:grid-cols-[1.1fr_0.9fr] md:gap-20">
            <Reveal delay={80}>
              <div className="space-y-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {personal.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
                >
                  Work with me
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={personal.resumeUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground/40"
                >
                  Download CV
                </a>
              </div>
            </Reveal>

            <Reveal delay={140}>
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
              <dl className="mt-8 space-y-5 border-t border-border pt-8 text-sm">
                <div className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">Based in</dt>
                  <dd className="text-right">{personal.location}</dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">Timezone</dt>
                  <dd className="text-right font-mono text-xs">{personal.timezone}</dd>
                </div>
                <div className="flex justify-between gap-6">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="text-right">{personal.availability}</dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={siteData.clients} duration={40} />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="By the numbers" title={<>A decade, <span className="italic">roughly counted.</span></>} />
          <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 60} className="bg-background p-8">
                <dt className="display text-5xl">
                  {stat.value}
                  <span className="text-accent">{stat.suffix}</span>
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Experience" title={<>Where I have <span className="italic">been useful.</span></>} />
          <ol className="mt-14 divide-y divide-border border-y border-border">
            {experience.map((job, i) => (
              <Reveal key={`${job.company}-${job.period}`} delay={i * 60} as="li">
                <div className="grid gap-3 py-8 md:grid-cols-[auto_1fr_1fr] md:items-baseline md:gap-10">
                  <span className="font-mono text-xs text-muted-foreground">{job.period}</span>
                  <div>
                    <h3 className="display text-2xl">{job.role}</h3>
                    <p className="mt-1 text-sm text-accent">{job.company}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">{job.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading eyebrow="Questions" title={<>Asked often <span className="italic">enough.</span></>} />
          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {faqs.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 60}>
                <div className="rounded-2xl border border-border bg-surface p-8">
                  <h3 className="display text-2xl">{faq.question}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
