import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { siteData } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"
import { formatDate } from "@/lib/utils"

export function JournalPreview() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Journal"
            title={
              <>
                Notes from
                <br />
                <span className="italic">the workbench.</span>
              </>
            }
          />
          <Reveal delay={100}>
            <Link
              href="/blog"
              className="link-underline inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
            >
              All writing
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 divide-y divide-border border-y border-border">
          {siteData.posts.map((post, i) => (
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
  )
}
