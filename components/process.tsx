import { siteData } from "@/lib/data"
import { SectionHeading } from "@/components/section-heading"
import { Reveal } from "@/components/reveal"

export function Process() {
  return (
    <section className="border-t border-border py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="How it goes"
          title={
            <>
              A process with no
              <br />
              <span className="italic">mystery in it.</span>
            </>
          }
          description="Same four phases every time, so you always know what week we are in and what you will see at the end of it."
        />

        <ol className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {siteData.process.map((step, i) => (
            <Reveal key={step.title} delay={i * 70} as="li" className="bg-background p-8">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-5 text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
