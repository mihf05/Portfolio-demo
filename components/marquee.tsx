import { cn } from "@/lib/utils"

type MarqueeProps = {
  items: string[]
  className?: string
  /** Seconds for one full loop. */
  duration?: number
}

export function Marquee({ items, className, duration = 34 }: MarqueeProps) {
  // The list is rendered twice so the -50% keyframe loops seamlessly.
  const doubled = [...items, ...items]

  return (
    <div className={cn("marquee-mask overflow-hidden border-y border-border py-6", className)}>
      <div
        className="animate-marquee flex w-max items-center gap-10"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {doubled.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="display whitespace-nowrap text-2xl text-muted-foreground sm:text-3xl">{item}</span>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
          </div>
        ))}
      </div>
    </div>
  )
}
