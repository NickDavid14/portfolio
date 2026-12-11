"use client"

import { motion } from "motion/react"

import { easeOut } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

type RisingTextProps = { text: string; delay?: number; stagger?: number; className?: string }

export function RisingText({ text, delay = 0, stagger = 0.035, className }: RisingTextProps) {
  return (
    <span aria-hidden="true" className={cn("block overflow-hidden pb-[0.06em]", className)}>
      {text.split("").map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block"
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + index * stagger, ease: easeOut }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}
