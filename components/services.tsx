import { siteData } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Services() {
  return (
    <section id="services" className="border-t border-border bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Four things I do
              <br />
              <span className="italic">properly.</span>
            </>
          }
          description="Most engagements combine two or three of these. I would rather go deep on a few than be vaguely available for everything."
        />

        <div className="mt-16 divide-y divide-border border-y border-border">
          {siteData.services.map((service, i) => (
            <Reveal key={service.title} delay={i * 60}>
              <div className="group grid gap-6 py-10 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-12">
                <span className="font-mono text-sm text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-2xl transition-colors group-hover:text-accent sm:text-3xl">
                  {service.title}
                </h3>
                <div>
                  <p className="text-base leading-relaxed text-muted-foreground">{service.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-border px-3 py-1 font-mono text-[0.6875rem] text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
