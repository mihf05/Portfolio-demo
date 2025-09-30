import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative z-10 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-primary/10 to-transparent border border-primary/30 p-8 md:p-12">
            <div className="relative z-10 space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Let's create something amazing together</h2>
              <p className="text-lg text-muted-foreground max-w-2xl text-balance">
                Ready to bring your ideas to life? Let's talk about how I can help you achieve your goals.
              </p>
              <Button size="lg" className="bg-foreground text-background hover:bg-foreground/90">
                Contact Me →
              </Button>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
