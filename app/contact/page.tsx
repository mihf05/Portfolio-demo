import type { Metadata } from "next"
import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"
import { siteData } from "@/lib/data"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project, ask a question, or just say hello.",
}

export default function ContactPage() {
  const { personal, social, faqs } = siteData

  const details = [
    { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
    { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/[^+\d]/g, "")}` },
    { icon: MapPin, label: "Location", value: personal.location },
  ]

  return (
    <section className="pt-32 pb-24 sm:pt-40 md:pt-48 md:pb-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h1 className="display mt-5 max-w-3xl text-[clamp(2.5rem,7vw,5.5rem)]">
            Tell me what you
            <br />
            <span className="italic text-accent">are trying to build.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            The more context you give me, the more useful my first reply will be. Deadlines and budgets welcome —
            they shape the answer rather than spoil it.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-14 md:grid-cols-[1.25fr_0.75fr] md:gap-20">
          <Reveal delay={80}>
            <div className="rounded-2xl border border-border bg-surface p-7 sm:p-10">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="space-y-10">
              <div>
                <p className="eyebrow">Direct</p>
                <ul className="mt-5 space-y-5">
                  {details.map((item) => (
                    <li key={item.label} className="flex items-start gap-4">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border">
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                      </span>
                      <div>
                        <p className="font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a href={item.href} className="link-underline mt-1 block text-sm">
                            {item.value}
                          </a>
                        ) : (
                          <p className="mt-1 text-sm">{item.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-surface p-7">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  <p className="text-sm font-medium">{personal.availability}</p>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Current lead time is roughly three weeks. Smaller audits and sprints can usually start sooner.
                </p>
              </div>

              <div>
                <p className="eyebrow">Elsewhere</p>
                <ul className="mt-5 space-y-2.5">
                  {social.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="link-underline text-sm text-muted-foreground hover:text-foreground"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-border pt-16 md:grid-cols-2">
          {faqs.map((faq, i) => (
            <Reveal key={faq.question} delay={i * 50}>
              <h2 className="display text-2xl">{faq.question}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
