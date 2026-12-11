"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "motion/react"

import { cn } from "@/lib/utils"

export type TimelineEntry = {
  id: string
  marker: string
  title: string
  caption?: ReactNode
  highlight?: boolean
  content: ReactNode
}

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const trackRef = useRef<HTMLOListElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 70%", "end 55%"] })
  const beamHeight = useTransform(scrollYProgress, [0, 1], [0, height])

  return (
    <div className="relative">
      <ol ref={trackRef} className="relative">
        {data.map((item) => (
          <li key={item.id} className="relative grid gap-4 pb-14 pl-10 md:grid-cols-12 md:gap-x-6 md:pb-20 md:pl-0">
            <div className="md:sticky md:top-28 md:col-span-4 md:self-start md:pl-12">
              <span className="label text-muted-foreground">{item.marker}</span>
              <p className="font-display mt-1 text-4xl leading-none tracking-[-0.04em] text-foreground/25 md:text-6xl">
                {item.title}
              </p>
              {item.caption && <div className="mt-3">{item.caption}</div>}
            </div>

            <span
              aria-hidden="true"
              className={cn(
                "absolute top-1 left-[11px] size-2.5 border border-foreground bg-background md:left-[3px]",
                item.highlight && "border-signal bg-signal"
              )}
            />

            <div className="md:col-span-7 md:col-start-6">{item.content}</div>
          </li>
        ))}
      </ol>

      <div aria-hidden="true" style={{ height }} className="absolute top-0 left-4 w-px bg-line md:left-2">
        <motion.div style={{ height: beamHeight }} className="absolute inset-x-0 top-0 w-px bg-signal" />
      </div>
    </div>
  )
}
