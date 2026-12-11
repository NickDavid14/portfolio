"use client"

import type { CSSProperties } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

type BorderBeamProps = {
  size?: number
  duration?: number
  delay?: number
  borderWidth?: number
  colorFrom?: string
  colorTo?: string
  className?: string
}

export function BorderBeam({
  size = 120,
  duration = 9,
  delay = 0,
  borderWidth = 2,
  colorFrom = "var(--signal)",
  colorTo = "var(--signal-ink)",
  className,
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      style={{ "--beam-width": `${borderWidth}px` } as CSSProperties}
      className="pointer-events-none absolute inset-0 rounded-[inherit] border-(length:--beam-width) border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] [mask-clip:padding-box,border-box] mask-intersect"
    >
      <motion.div
        style={
          {
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            "--beam-from": colorFrom,
            "--beam-to": colorTo,
          } as CSSProperties
        }
        initial={{ offsetDistance: "0%" }}
        animate={{ offsetDistance: ["0%", "100%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration, delay: -delay }}
        className={cn(
          "absolute aspect-square bg-linear-to-l from-(--beam-from) via-(--beam-to) to-transparent",
          className
        )}
      />
    </div>
  )
}
