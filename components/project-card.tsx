import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"
import Image from "next/image"

interface ProjectCardProps {
  tag: string
  title: string
  metrics: string[]
  image: string
  link: string
}

export function ProjectCard({ tag, title, metrics, image, link }: ProjectCardProps) {
  return (
    <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
      <div className="grid md:grid-cols-2 gap-6 p-6 md:p-8">
        <div className="space-y-6">
          <div className="space-y-3">
            <p className="text-xs text-primary font-medium tracking-wider uppercase">{tag}</p>
            <h3 className="text-2xl md:text-3xl font-bold text-balance">{title}</h3>
          </div>

          <ul className="space-y-3">
            {metrics.map((metric, index) => (
              <li key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{metric}</span>
              </li>
            ))}
          </ul>

          <Button variant="outline" className="w-full sm:w-auto bg-transparent">
            Visit Live Site →
          </Button>
        </div>

        <div className="relative aspect-video md:aspect-auto rounded-lg overflow-hidden border border-border/50">
          <Image src={image || "/placeholder.svg"} alt={title} fill className="object-cover" />
        </div>
      </div>
    </Card>
  )
}
