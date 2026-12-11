import type { ReactNode } from "react"

import { CornerMarks } from "@/components/graphics/corner-marks"
import { cn } from "@/lib/utils"

type FigureFrameProps = { code: string; caption: ReactNode; children: ReactNode; className?: string }

export function FigureFrame({ code, caption, children, className }: FigureFrameProps) {
  return (
    <figure className={cn("relative", className)}>
      <div className="relative overflow-hidden border border-line bg-surface">
        {children}
        <CornerMarks className="m-2" size="size-2.5" />
      </div>
      <figcaption className="label mt-3 flex gap-3 text-muted-foreground">
        <span className="text-signal-ink">{code}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}
