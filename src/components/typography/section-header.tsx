import type { ReactNode } from "react"

import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  index: string
  label: string
  titleId: string
  title: ReactNode
  aside?: ReactNode
  className?: string
}

export function SectionHeader({ index, label, titleId, title, aside, className }: SectionHeaderProps) {
  return (
    <header className={cn("mb-14 md:mb-20", className)}>
      <div className="flex items-center gap-4 border-t border-line-strong pt-4">
        <span className="label text-signal-ink">{index}</span>
        <span className="label text-muted-foreground">{label}</span>
        {aside && <div className="label ml-auto text-muted-foreground">{aside}</div>}
      </div>
      <Reveal>
        <h2
          id={titleId}
          className="font-display mt-8 max-w-5xl text-[clamp(2.25rem,7vw,5.75rem)] leading-[0.92] tracking-[-0.035em] uppercase md:mt-10"
        >
          {title}
        </h2>
      </Reveal>
    </header>
  )
}
