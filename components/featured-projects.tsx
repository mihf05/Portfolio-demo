import { ProjectCard } from "@/components/project-card"

const projects = [
  {
    tag: "SAAS COPY • 2023",
    title: "Dark Saas Landing Page",
    metrics: ["Enhanced user experience by 40%", "Improved site speed by 50%", "Increased mobile traffic by 35%"],
    image: "/dark-purple-gradient-one-task-at-a-time-interface.jpg",
    link: "#",
  },
  {
    tag: "INNOVATION CO • 2023",
    title: "Light Saas Landing Page",
    metrics: ["Boosted sales by 30%", "Enhanced customer reach by 50%", "Increased brand awareness by 40%"],
    image: "/light-blue-productivity-pathway-interface-with-3d-.jpg",
    link: "#",
  },
  {
    tag: "QUANTUM DYNAMICS • 2023",
    title: "AI Startup Landing Page",
    metrics: ["Enhanced user experience by 40%", "Improved site speed by 60%", "Increased user retention by 35%"],
    image: "/dark-purple-ai-seo-glowing-sphere-interface.jpg",
    link: "#",
  },
]

export function FeaturedProjects() {
  return (
    <section id="projects" className="relative z-10 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm text-primary font-medium tracking-wider uppercase">Real-World Results</p>
          <h2 className="text-3xl md:text-5xl font-bold text-balance">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">
            See how I transformed concepts into engaging digital experiences.
          </p>
        </div>

        <div className="grid gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
