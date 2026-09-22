import Link from "next/link"
import { ArrowUp } from "lucide-react"
import { siteData } from "@/lib/data"

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="display text-3xl sm:text-4xl">
              Let&rsquo;s make something
              <span className="italic text-accent"> worth keeping.</span>
            </p>
            <Link
              href={`mailto:${siteData.personal.email}`}
              className="link-underline mt-6 inline-block font-mono text-sm text-muted-foreground hover:text-foreground"
            >
              {siteData.personal.email}
            </Link>
          </div>

          <div>
            <p className="eyebrow">Pages</p>
            <ul className="mt-4 space-y-2.5">
              {siteData.navigation.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {siteData.social.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteData.personal.name}. Built with Next.js.
          </p>
          <div className="flex items-center gap-6">
            <p className="font-mono">{siteData.personal.location}</p>
            <a href="#main" className="inline-flex items-center gap-1 transition-colors hover:text-foreground">
              Back to top <ArrowUp className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
