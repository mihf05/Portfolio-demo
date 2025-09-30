import { Card } from "@/components/ui/card"
import Image from "next/image"
import { BookOpen, Camera, Plane, Dumbbell, Music, Gamepad2, ChefHat, Mountain } from "lucide-react"
import { siteData } from "@/lib/data"

const iconMap: Record<string, any> = {
  BookOpen,
  Camera,
  Plane,
  Dumbbell,
  Music,
  Gamepad2,
  ChefHat,
  Mountain,
}

const interests = ["Reading", "Photography", "Traveling", "Fitness", "Music", "Gaming", "Cooking", "Hiking"]

export function AboutMe() {
  const { about } = siteData

  return (
    <section id="about" className="relative z-10 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm text-primary font-medium tracking-wider uppercase">About Me</p>
          <h2 className="text-3xl md:text-5xl font-bold text-balance">{about.title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-balance">{about.description}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* My Reads */}
          <Card className="p-6 md:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold">My Reads</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">{about.currentBook.description}</p>
            <div className="relative aspect-[3/4] max-w-[200px] mx-auto">
              <Image
                src={about.currentBook.cover || "/placeholder.svg"}
                alt={about.currentBook.title}
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </Card>

          {/* My Toolbox */}
          <Card className="p-6 md:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl">🛠️</span>
              <h3 className="text-xl font-bold">My Toolbox</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              These are the technologies and tools I use to bring ideas to life.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {about.tools.map((tool, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="w-12 h-12 relative">
                    <Image src={tool.icon || "/placeholder.svg"} alt={tool.name} fill className="object-contain" />
                  </div>
                  <span className="text-xs font-medium text-center">{tool.name}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Beyond the Code */}
          <Card className="md:col-span-2 p-6 md:p-8 border-border/50 bg-card/50 backdrop-blur-sm">
            <div className="grid md:grid-cols-[300px_1fr] gap-8 items-start">
              {/* Map Image */}
              <div className="relative aspect-square w-full max-w-[300px] mx-auto md:mx-0">
                <Image
                  src={about.mapImage || "/placeholder.svg"}
                  alt="World map"
                  fill
                  className="object-contain opacity-80 rounded-lg"
                />
              </div>

              {/* Content */}
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-2xl">🎯</span>
                  <h3 className="text-xl font-bold">Beyond the Code</h3>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  When I'm not coding, you'll find me exploring these passions.
                </p>
                <div className="flex flex-wrap gap-3">
                  {about.interests.map((interest, index) => {
                    const Icon = iconMap[interest.icon]
                    return (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/30 flex items-center gap-2"
                      >
                        {Icon && <Icon className="w-4 h-4" />}
                        {interest.name}
                      </span>
                    )
                  })}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
