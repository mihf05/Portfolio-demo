import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { getPost, siteData } from "@/lib/data"
import { Reveal } from "@/components/reveal"
import { formatDate } from "@/lib/utils"

type Params = { params: { slug: string } }

export function generateStaticParams() {
  return siteData.posts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const post = getPost(params.slug)
  if (!post) return { title: "Post not found" }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { images: [post.cover], type: "article" },
  }
}

export default function PostPage({ params }: Params) {
  const post = getPost(params.slug)
  if (!post) notFound()

  const index = siteData.posts.findIndex((p) => p.slug === post.slug)
  const next = siteData.posts[(index + 1) % siteData.posts.length]

  return (
    <article className="pt-32 pb-24 sm:pt-40 md:pt-48 md:pb-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Journal
          </Link>

          <p className="eyebrow mt-10">
            {post.category} · {formatDate(post.date)} · {post.readTime}
          </p>
          <h1 className="display mt-5 text-[clamp(2.25rem,6vw,4rem)]">{post.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-surface">
            <Image src={post.cover} alt="" width={1200} height={900} priority className="h-full w-full object-cover" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mt-14 space-y-6 text-lg leading-[1.75] text-foreground/85">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={160}>
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-8">
            <p className="text-sm text-muted-foreground">
              Written by {siteData.personal.name}
            </p>
            <Link href={`mailto:${siteData.personal.email}`} className="link-underline text-sm">
              Disagree? Tell me.
            </Link>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <Link href={`/blog/${next.slug}`} className="group mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-border pt-10">
            <div>
              <p className="eyebrow">Next entry</p>
              <p className="display mt-3 text-2xl transition-colors group-hover:text-accent sm:text-3xl">{next.title}</p>
            </div>
            <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
          </Link>
        </Reveal>
      </div>
    </article>
  )
}
