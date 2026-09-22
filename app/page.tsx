import { Hero } from "@/components/hero"
import { Marquee } from "@/components/marquee"
import { SelectedWork } from "@/components/selected-work"
import { Services } from "@/components/services"
import { AboutStrip } from "@/components/about-strip"
import { Process } from "@/components/process"
import { Testimonials } from "@/components/testimonials"
import { JournalPreview } from "@/components/journal-preview"
import { ContactCTA } from "@/components/contact-cta"
import { siteData } from "@/lib/data"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={siteData.marquee} />
      <SelectedWork />
      <Services />
      <AboutStrip />
      <Process />
      <Testimonials />
      <JournalPreview />
      <ContactCTA />
    </>
  )
}
