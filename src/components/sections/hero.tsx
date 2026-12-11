"use client"

import { motion } from "motion/react"
import { ArrowDownIcon, ArrowRightIcon } from "lucide-react"

import { Monogram } from "@/components/brand/monogram"
import { GridGuides } from "@/components/graphics/grid-guides"
import { MonogramPlate } from "@/components/graphics/monogram-plate"
import { easeOut } from "@/components/motion/reveal"
import { RisingText } from "@/components/motion/rising-text"
import { TypedSuffix } from "@/components/motion/typed-suffix"
import { ActionLink } from "@/components/ui/action-link"
import { hero, profile, site } from "@/content/profile"

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: easeOut },
})

export function Hero() {
  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="frame relative isolate flex min-h-svh flex-col pt-24 pb-6 md:pt-28"
    >
      <GridGuides className="-z-10 opacity-60" />

      <motion.div {...fadeUp(0.1)} className="label flex items-center justify-between border-b border-line pb-3 text-muted-foreground">
        <span>
          <span className="text-signal-ink">ND—001</span> · Portfólio
        </span>
        <span>{profile.coordinates}</span>
      </motion.div>

      <div className="grid flex-1 content-center gap-y-10 py-10 md:grid-cols-12 md:gap-x-6 md:py-14">
        <h1
          id="hero-title"
          className="font-display text-[14vw] leading-[0.84] tracking-[-0.045em] uppercase md:col-span-12 md:text-[12.2vw] 2xl:text-[12.5rem]"
        >
          <span className="sr-only">
            {profile.name} — {profile.role}
          </span>
          <RisingText text="Nicolas" delay={0.15} />
          <span className="flex items-baseline gap-[0.06em] whitespace-nowrap">
            <RisingText text="David" delay={0.4} />
            <TypedSuffix delay={1} />
          </span>
        </h1>

        <div className="md:col-span-7 lg:col-span-6">
          <motion.p {...fadeUp(0.7)} className="max-w-xl text-xl leading-snug tracking-tight text-balance md:text-2xl">
            {hero.statement}
          </motion.p>
          <motion.p {...fadeUp(0.8)} className="mt-4 max-w-md text-base text-muted-foreground">
            {hero.context}
          </motion.p>
          <motion.div {...fadeUp(0.9)} className="mt-8 flex flex-wrap items-center gap-3">
            <ActionLink href="#projetos" variant="signal">
              Ver projetos
              <ArrowRightIcon />
            </ActionLink>
            <ActionLink href="#contato" variant="outline">
              Contato
            </ActionLink>
          </motion.div>
        </div>

        <MonogramPlate className="hidden md:col-span-4 md:col-start-9 md:block lg:col-span-3 lg:col-start-10" />
      </div>

      <motion.div
        {...fadeUp(1.1)}
        className="label flex items-end justify-between gap-6 border-t border-line pt-3 text-muted-foreground"
      >
        <a href="#sobre" className="group flex items-center gap-3 transition-colors hover:text-foreground">
          <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-line">
            <span className="absolute inset-0 animate-scroll-cue bg-signal" />
          </span>
          <span>
            01 — Sobre <ArrowDownIcon className="inline size-3" />
          </span>
        </a>
        <span className="flex items-center gap-3">
          <Monogram className="h-5 w-auto md:hidden" />
          <span className="text-right">{site.tagline.join(" · ")}</span>
        </span>
      </motion.div>
    </section>
  )
}
