"use client"

import Image from "next/image"
import { useRef, useSyncExternalStore } from "react"
import { motion } from "motion/react"
import { ArrowDownRightIcon, MoveIcon } from "lucide-react"

import { DotPattern } from "@/components/ui/dot-pattern"
import { NumberTicker } from "@/components/ui/number-ticker"
import { heroFacts, profile } from "@/content/profile"
import { cn } from "@/lib/utils"

const ease = [0.2, 0.8, 0.2, 1] as const

function AnimatedWord({ word, delay, className }: { word: string; delay: number; className?: string }) {
  return (
    <span className={cn("block overflow-hidden pb-[0.04em]", className)}>
      {word.split("").map((letter, index) => (
        <motion.span
          key={`${letter}-${index}`}
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.9, delay: delay + index * 0.04, ease }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  )
}

function OrbitBadge() {
  return (
    <div className="relative hidden size-32 shrink-0 lg:block" aria-label="Aberto a oportunidades">
      <svg viewBox="0 0 120 120" className="size-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="orbit" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
        </defs>
        <text className="fill-foreground font-mono text-[10.4px] tracking-[0.14em] uppercase">
          <textPath href="#orbit">aberto a oportunidades · aberto a oportunidades · </textPath>
        </text>
      </svg>
      <span className="absolute inset-8 grid place-items-center rounded-full bg-brand text-white">
        <ArrowDownRightIcon className="size-7" />
      </span>
    </div>
  )
}

const dragQuery = "(min-width: 1024px) and (hover: hover) and (pointer: fine)"

function subscribeToDragQuery(onChange: () => void) {
  const media = window.matchMedia(dragQuery)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function useCanDrag() {
  return useSyncExternalStore(
    subscribeToDragQuery,
    () => window.matchMedia(dragQuery).matches,
    () => false
  )
}

type Stat = { value: number; label: string }

export function Hero({ repoCount }: { repoCount: number }) {
  const constraintsRef = useRef<HTMLDivElement>(null)
  const canDrag = useCanDrag()

  const stats: Stat[] = [
    { value: 3, label: "projetos profissionais" },
    { value: repoCount, label: "repositórios públicos" },
    { value: 3, label: "certificações" },
    { value: 2023, label: "escrevendo código desde" },
  ]

  return (
    <section id="topo" ref={constraintsRef} className="relative isolate overflow-hidden px-4 pt-28 pb-12 md:px-14 md:pt-36">
      <DotPattern
        width={22}
        height={22}
        className="-z-10 text-foreground/15 mask-[radial-gradient(ellipse_at_top_right,black_10%,transparent_65%)]"
      />

      <motion.p
        className="mb-3 font-mono text-xs text-brand"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {"// olá, eu sou o"}
      </motion.p>

      <h1
        className="text-[clamp(4.2rem,17vw,15.5rem)] leading-[0.82] font-extrabold tracking-[-0.045em]"
      >
        <AnimatedWord word={profile.firstName} delay={0} />
        <span className="flex items-end md:pl-[12vw]">
          <AnimatedWord word={profile.lastName} delay={0.18} />
          <motion.span
            className="text-brand"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: "spring", stiffness: 300, damping: 12 }}
          >
            .
          </motion.span>
        </span>
      </h1>

      <div className="mt-10 grid items-end gap-10 md:grid-cols-[1.2fr_auto_auto] lg:grid-cols-[1fr_auto]">
        <motion.p
          className="max-w-[30ch] text-xl leading-snug md:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease }}
        >
          Desenvolvedor de software que gosta de transformar{" "}
          <em className="font-semibold not-italic text-brand">ideias soltas</em> em interfaces que funcionam de
          verdade — do Figma ao banco de dados.
        </motion.p>

        <motion.figure
          drag={canDrag}
          dragConstraints={constraintsRef}
          dragElastic={0.2}
          whileHover={canDrag ? { rotate: -2, scale: 1.04 } : undefined}
          whileDrag={{ scale: 1.08, rotate: 0, cursor: "grabbing" }}
          initial={{ opacity: 0, rotate: 12, y: 40 }}
          animate={{ opacity: 1, rotate: 4, y: 0 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 120, damping: 14 }}
          className="relative z-10 w-44 justify-self-end lg:cursor-grab bg-[#fffdf8] p-2.5 pb-3.5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.45)] md:w-48 lg:absolute lg:top-36 lg:right-14 lg:w-56 xl:right-24"
        >
          <Image
            src={profile.avatar}
            alt={`Foto de ${profile.name}`}
            width={400}
            height={400}
            priority
            draggable={false}
            className="aspect-square w-full bg-paper-deep object-cover saturate-[.85]"
          />
          <figcaption className="mt-2 text-center font-heading text-sm leading-tight font-medium text-[#161415]">
            eu, provavelmente pensando em código
          </figcaption>
          {canDrag && (
            <span className="absolute -top-3 -left-3 flex items-center gap-1 rounded-full bg-ink px-2 py-1 font-mono text-[10px] text-paper">
              <MoveIcon className="size-3" />
              me arrasta
            </span>
          )}
        </motion.figure>

        <OrbitBadge />
      </div>

      <ul className="mt-14 flex flex-wrap gap-x-9 gap-y-2 border-t pt-5 font-mono text-xs">
        {heroFacts.map((fact) => (
          <li key={fact.label}>
            <span className="mr-2 text-brand">
              {fact.label} <span className="text-muted-foreground">→</span>
            </span>
            {fact.value}
          </li>
        ))}
      </ul>

      <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border bg-border md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-background p-5">
            <dt className="font-mono text-[11px] text-muted-foreground">{stat.label}</dt>
            <dd className="mt-1 text-4xl font-bold tracking-tight md:text-5xl">
              <NumberTicker
                value={stat.value}
                startValue={stat.value > 1000 ? 1990 : 0}
                className="tracking-tight text-foreground dark:text-foreground"
                useGrouping={false}
              />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
