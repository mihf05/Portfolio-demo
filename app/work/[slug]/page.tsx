import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { getProject, siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { ContactCTA } from "@/components/contact-cta"

type Params = { params: { slug: string } }

export function generateStaticParams() {
  return siteData.projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug)
  if (!project) return { title: "Project not found" }
  return {
    title: `${project.client} — ${project.title}`,
    description: project.summary,
    openGraph: { images: [project.cover] },
  }
}

export default function ProjectPage({ params }: Params) {
  const project = getProject(params.slug)
  if (!project) notFound()

  const index = siteData.projects.findIndex((p) => p.slug === project.slug)
  const next = siteData.projects[(index + 1) % siteData.projects.length]

  return (
    <>
      <article>
        <header className="pt-32 sm:pt-40 md:pt-48">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Reveal>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                All work
              </Link>

              <p className="eyebrow mt-10">
                {project.client} · {project.year} · {project.discipline}
              </p>
              <h1 className="display mt-5 max-w-4xl text-[clamp(2.25rem,6.5vw,5rem)]">{project.title}</h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={project.cover}
                  alt=""
                  width={1200}
                  height={900}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          </div>
        </header>

        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <div className="grid gap-14 md:grid-cols-[0.6fr_1.4fr] md:gap-20">
              <Reveal>
                <dl className="space-y-8 border-t border-border pt-8 text-sm md:sticky md:top-28">
                  <div>
                    <dt className="eyebrow">Role</dt>
                    <dd className="mt-2 space-y-1">
                      {project.role.map((r) => (
                        <p key={r}>{r}</p>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Timeline</dt>
                    <dd className="mt-2">{project.timeline}</dd>
                  </div>
                  <div>
                    <dt className="eyebrow">Stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <span key={s} className="rounded-full border border-border px-3 py-1 font-mono text-[0.6875rem] text-muted-foreground">
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                  {project.liveUrl && (
                    <div>
                      <dt className="eyebrow">Live</dt>
                      <dd className="mt-2">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline inline-flex items-center gap-1"
                        >
                          Visit site <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </Reveal>

              <div className="space-y-16">
                <Reveal>
                  <h2 className="display text-3xl sm:text-4xl">The problem</h2>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{project.challenge}</p>
                </Reveal>

                <Reveal delay={60}>
                  <h2 className="display text-3xl sm:text-4xl">What I did</h2>
                  <ol className="mt-6 divide-y divide-border border-y border-border">
                    {project.approach.map((step, i) => (
                      <li key={step} className="flex gap-6 py-6">
                        <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                        <p className="text-base leading-relaxed text-muted-foreground">{step}</p>
                      </li>
                    ))}
                  </ol>
                </Reveal>

                <Reveal delay={90}>
                  <h2 className="display text-3xl sm:text-4xl">The outcome</h2>
                  <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">{project.outcome}</p>
                  <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
                    {project.results.map((result) => (
                      <div key={result.label} className="bg-background p-7">
                        <dt className="display text-4xl text-accent">{result.value}</dt>
                        <dd className="mt-3 text-xs leading-relaxed text-muted-foreground">{result.label}</dd>
                      </div>
                    ))}
                  </dl>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="mx-auto max-w-6xl space-y-12 px-5 sm:px-8">
            {project.gallery.map((item, i) => (
              <Reveal key={item.src} delay={i * 60}>
                <figure>
                  <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <Image src={item.src} alt={item.caption} width={1200} height={900} className="h-full w-full object-cover" />
                  </div>
                  <figcaption className="mt-4 font-mono text-xs text-muted-foreground">{item.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="border-t border-border py-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Link href={`/work/${next.slug}`} className="group flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Next project</p>
                <p className="display mt-3 text-3xl transition-colors group-hover:text-accent sm:text-4xl">
                  {next.title}
                </p>
              </div>
              <ArrowUpRight className="h-6 w-6 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
            </Link>
          </div>
        </section>
      </article>

      <ContactCTA />
    </>
  )
}
