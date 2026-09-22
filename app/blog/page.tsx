import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { ContactCTA } from "@/components/contact-cta"
import { formatDate } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on design systems, craft and the parts of the process nobody photographs.",
}

export default function JournalPage() {
  const [lead, ...rest] = siteData.posts

  return (
    <>
      <section className="pt-32 pb-16 sm:pt-40 md:pt-48">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="eyebrow">Journal · {siteData.posts.length} entries</p>
            <h1 className="display mt-5 text-[clamp(2.75rem,8vw,6rem)]">
              Notes from
              <br />
              <span className="italic text-accent">the workbench.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Short pieces on craft, design systems and the parts of the process nobody photographs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <Link href={`/blog/${lead.slug}`} className="group grid gap-8 md:grid-cols-2 md:items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
                <Image
                  src={lead.cover}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 600px"
                  className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div>
                <p className="eyebrow">
                  {lead.category} · {formatDate(lead.date)} · {lead.readTime}
                </p>
                <h2 className="display mt-4 text-[clamp(1.875rem,4vw,3rem)] transition-colors group-hover:text-accent">
                  {lead.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">{lead.excerpt}</p>
                <span className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  Read it <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-20 divide-y divide-border border-y border-border">
            {rest.map((post, i) => (
              <Reveal key={post.slug} delay={i * 60}>
                <Link href={`/blog/${post.slug}`} className="group grid gap-3 py-8 md:grid-cols-[auto_1fr_auto] md:items-baseline md:gap-10">
                  <span className="font-mono text-xs text-muted-foreground">{formatDate(post.date)}</span>
                  <div>
                    <h3 className="display text-2xl transition-colors group-hover:text-accent sm:text-3xl">{post.title}</h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{post.readTime}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
