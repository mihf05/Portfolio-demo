import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse" />
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-primary/50 overflow-hidden bg-muted">
              <Image src="/professional-developer-avatar.png" alt="Profile" width={112} height={112} className="object-cover" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <p className="text-sm text-muted-foreground font-medium">Available for new projects</p>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance leading-tight">
          Building Exceptional
          <br />
          User Experiences
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
          I am a passionate developer dedicated to crafting beautiful, functional, and user-centered digital
          experiences. Let's build something amazing together.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" variant="outline" className="border-border/50 hover:bg-accent bg-transparent">
            Explore My Work
          </Button>
          <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90 gap-2">
            Let's Connect
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
