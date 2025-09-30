export function TechMarquee() {
  const technologies = ["JAVASCRIPT", "TYPESCRIPT", "REACT", "NEXT.JS", "TAILWIND", "NODE.JS", "FIGMA", "WEBFLOW"]

  return (
    <div className="relative z-10 py-12 border-y border-primary/30 bg-primary/5 overflow-hidden">
      <div className="flex whitespace-nowrap">
        <div className="flex items-center gap-8 animate-marquee">
          {[...technologies, ...technologies].map((tech, index) => (
            <span key={index} className="text-sm font-bold tracking-wider text-primary px-4">
              ★ {tech}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-8 animate-marquee" aria-hidden="true">
          {[...technologies, ...technologies].map((tech, index) => (
            <span key={index} className="text-sm font-bold tracking-wider text-primary px-4">
              ★ {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
