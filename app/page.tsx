import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedProjects } from "@/components/featured-projects"
import { TechMarquee } from "@/components/tech-marquee"
import { Testimonials } from "@/components/testimonials"
import { AboutMe } from "@/components/about-me"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <StarField />
      <Header />
      <main>
        <Hero />
        <FeaturedProjects />
        <TechMarquee />
        <Testimonials />
        <AboutMe />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
