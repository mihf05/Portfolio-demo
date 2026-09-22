import { siteData } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Testimonials() {
  return (
    <section className="border-t border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kind words"
          title={
            <>
              What people say
              <br />
              <span className="italic">afterwards.</span>
            </>
          }
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {siteData.testimonials.map((item, i) => (
            <Reveal key={item.name} delay={i * 60}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-border bg-background p-8">
                <blockquote className="display text-xl leading-snug sm:text-2xl">
                  <span className="text-accent">&ldquo;</span>
                  {item.quote}
                  <span className="text-accent">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-8 border-t border-border pt-5">
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
