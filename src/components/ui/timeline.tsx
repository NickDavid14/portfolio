"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { motion, useScroll, useTransform } from "motion/react"

import { cn } from "@/lib/utils"

export type TimelineEntry = {
  id: string
  title: string
  caption?: ReactNode
  highlight?: boolean
  content: ReactNode
}

export function Timeline({ data }: { data: TimelineEntry[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const observer = new ResizeObserver(([entry]) => setHeight(entry.contentRect.height))
    observer.observe(track)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start 10%", "end 50%"] })
  const beamHeight = useTransform(scrollYProgress, [0, 1], [0, height])
  const beamOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])

  return (
    <div ref={containerRef} className="w-full">
      <div ref={trackRef} className="relative pb-10">
        {data.map((item) => (
          <div key={item.id} className="flex justify-start pt-10 md:gap-10 md:pt-32 first:md:pt-10">
            <div className="sticky top-32 z-20 flex max-w-xs flex-col items-center self-start md:w-full md:flex-row lg:max-w-sm">
              <div className="absolute left-3 flex size-10 items-center justify-center rounded-full bg-background">
                <motion.div
                  initial={{ scale: 0.6 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ margin: "-40% 0px -40% 0px" }}
                  className={cn(
                    "size-4 rounded-full border-[3px] border-foreground bg-background",
                    item.highlight && "border-brand bg-brand shadow-[0_0_0_6px_var(--brand-soft)]"
                  )}
                />
              </div>
              <div className="hidden md:block md:pl-20">
                <h3 className="text-4xl leading-none font-bold tracking-tight text-muted-foreground/70 lg:text-5xl">
                  {item.title}
                </h3>
                {item.caption && <div className="mt-3">{item.caption}</div>}
              </div>
            </div>

            <div className="relative w-full pr-2 pl-20 md:pl-4">
              <div className="mb-4 md:hidden">
                <h3 className="text-2xl font-bold tracking-tight text-muted-foreground">{item.title}</h3>
                {item.caption && <div className="mt-2">{item.caption}</div>}
              </div>
              {item.content}
            </div>
          </div>
        ))}

        <div
          style={{ height }}
          className="absolute top-0 left-8 w-0.5 overflow-hidden bg-linear-to-b from-transparent via-border to-transparent mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]"
        >
          <motion.div
            style={{ height: beamHeight, opacity: beamOpacity }}
            className="absolute inset-x-0 top-0 w-0.5 rounded-full bg-linear-to-t from-brand via-pop via-10% to-transparent"
          />
        </div>
      </div>
    </div>
  )
}
