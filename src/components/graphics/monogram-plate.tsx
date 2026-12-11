"use client"

import { motion } from "motion/react"

import { Monogram } from "@/components/brand/monogram"
import { CornerMarks } from "@/components/graphics/corner-marks"
import { easeOut } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

export function MonogramPlate({ className }: { className?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.5, ease: easeOut }}
      className={cn("relative border border-line p-6 lg:p-8", className)}
    >
      <CornerMarks className="-m-px" />
      <div className="label flex justify-between text-muted-foreground">
        <span>fig. 00</span>
        <span>construção</span>
      </div>

      <Monogram title="Monograma ND" guides className="my-6 w-full text-foreground" />

      <div aria-hidden="true" className="label flex items-center gap-2 text-muted-foreground">
        <span className="h-px flex-1 bg-line-strong" />
        <span>45° · sem curvas</span>
        <span className="h-px flex-1 bg-line-strong" />
      </div>
    </motion.figure>
  )
}
