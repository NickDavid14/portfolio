"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

type Frame = { line: boolean; text: string; hold: number }

function buildFrames(suffix: string): Frame[] {
  const typing = Array.from(suffix, (_, index) => ({ line: false, text: suffix.slice(0, index + 1), hold: 130 }))
  const erasing = typing
    .slice(0, -1)
    .toReversed()
    .map((frame) => ({ ...frame, hold: 80 }))

  return [
    { line: true, text: "", hold: 3300 },
    { line: false, text: "", hold: 450 },
    ...typing.slice(0, -1),
    { ...typing[typing.length - 1], hold: 2600 },
    ...erasing,
    { line: false, text: "", hold: 500 },
  ]
}

type TypedSuffixProps = { suffix?: string; delay?: number; className?: string }

export function TypedSuffix({ suffix = ".DEV", delay = 0, className }: TypedSuffixProps) {
  const reduceMotion = useReducedMotion()
  const [frames] = useState(() => buildFrames(suffix))
  const [step, setStep] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(
      () => setStep((current) => (current === null ? 0 : (current + 1) % frames.length)),
      step === null ? delay * 1000 : frames[step].hold
    )
    return () => clearTimeout(timer)
  }, [step, frames, delay])

  const frame = step === null ? frames[0] : frames[step]

  return (
    <span aria-hidden="true" className={cn("inline-flex items-baseline text-signal-ink", className)}>
      <AnimatePresence initial={false}>
        {frame.line && (
          <motion.span
            key="line"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.2, 0.8, 0.2, 1] }}
            className="inline-flex w-[0.62em] origin-left"
          >
            <span className="block h-[0.085em] min-h-1 w-full animate-caret bg-signal" />
          </motion.span>
        )}
      </AnimatePresence>
      {frame.text && <span>{frame.text}</span>}
    </span>
  )
}
