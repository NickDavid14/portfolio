"use client"

import { motion, type HTMLMotionProps } from "motion/react"

export const easeOut = [0.2, 0.8, 0.2, 1] as const

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; distance?: number }

export function Reveal({ delay = 0, distance = 20, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: easeOut }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
