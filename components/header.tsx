import Link from "next/link"
import { Button } from "@/components/ui/button"
import { siteData } from "@/lib/data"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-lg font-semibold">
            <span className="hidden sm:inline">Portfolio</span>
          </Link>

          <nav className="flex items-center gap-6 sm:gap-8">
            {siteData.navigation.slice(0, -1).map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <Button asChild size="sm" className="bg-foreground text-background hover:bg-foreground/90 font-medium">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
