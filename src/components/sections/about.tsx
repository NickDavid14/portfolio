import type { ReactNode } from "react"
import Image from "next/image"

import { Reveal } from "@/components/motion/reveal"
import { SectionHeader } from "@/components/typography/section-header"
import { BorderBeam } from "@/components/ui/border-beam"
import { NumberTicker } from "@/components/ui/number-ticker"
import { about, profile, stats } from "@/content/profile"
import { cn } from "@/lib/utils"

const hoverTile = "group/tile transition-colors duration-300 hover:bg-surface"

function HoverLine() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover/tile:scale-x-100"
    />
  )
}

type TileProps = { code?: string; label?: string; hover?: boolean; className?: string; children: ReactNode }

function Tile({ code, label, hover = false, className, children }: TileProps) {
  return (
    <div className={cn("relative flex flex-col bg-background p-5 md:p-8", hover && hoverTile, className)}>
      {hover && <HoverLine />}
      {label && (
        <p className="label flex gap-3 text-muted-foreground">
          {code && <span className="text-signal-ink">{code}</span>}
          {label}
        </p>
      )}
      {children}
    </div>
  )
}

export function About({ repoCount }: { repoCount: number | null }) {
  const figures = [
    stats[0],
    ...(repoCount ? [{ label: "Repositórios públicos", value: repoCount }] : []),
    stats[1],
    stats[2],
  ]

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="frame py-24 md:py-36">
      <SectionHeader
        index="01"
        label="Sobre"
        titleId="sobre-title"
        title="A pessoa por trás do código"
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-6 lg:grid-cols-12">
          <figure className="relative aspect-square overflow-hidden bg-surface md:col-span-2 md:aspect-auto md:min-h-72 lg:col-span-4 lg:row-span-2">
            <Image
              src={profile.avatar}
              alt={`Retrato de ${profile.name} em ${profile.photoPlace}`}
              fill
              unoptimized
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
            <figcaption className="label absolute inset-x-0 bottom-0 flex flex-wrap justify-between gap-x-3 gap-y-1 bg-linear-to-t from-graphite/80 to-transparent px-5 pt-10 pb-4 text-offwhite">
              <span>{profile.name}</span>
              <span>{profile.photoPlace}</span>
            </figcaption>
          </figure>

          <Tile code="A.01" label="Quem sou" className="md:col-span-4 lg:col-span-8">
            <p className="mt-6 text-xl leading-[1.35] tracking-tight text-pretty md:text-2xl lg:mt-auto lg:pt-10 lg:text-[1.75rem]">
              {about.paragraphs[0]}
            </p>
          </Tile>

          <Tile code="A.02" label="Como eu penso" className="overflow-hidden md:col-span-6 lg:col-span-8">
            <BorderBeam />
            <p className="mt-6 text-lg leading-normal tracking-tight text-pretty md:text-xl lg:text-2xl">{about.paragraphs[1]}</p>
            <p className="mt-6 flex gap-3 text-lg leading-snug font-semibold tracking-tight text-pretty md:text-xl lg:text-2xl">
              <span aria-hidden="true" className="mt-[0.65em] h-0.5 w-6 shrink-0 bg-signal-ink" />
              {about.paragraphs[2]}
            </p>
          </Tile>

          {about.facts.map((fact, index) => (
            <Tile
              key={fact.label}
              code={`B.0${index + 1}`}
              label={fact.label}
              hover
              className="md:col-span-3 lg:col-span-3"
            >
              <p className="mt-6 text-lg leading-snug tracking-tight lg:mt-auto lg:pt-8">{fact.value}</p>
              {fact.detail && <p className="label mt-2 text-muted-foreground">{fact.detail}</p>}
            </Tile>
          ))}

          <Tile code="C.01" label="Como trabalho" hover className="md:col-span-6 lg:col-span-4">
            <ul className="mt-6 flex flex-wrap gap-2 lg:mt-auto lg:pt-8">
              {about.principles.map((principle) => (
                <li key={principle} className="flex items-center gap-2 border border-line px-3 py-1.5 text-sm tracking-tight">
                  <span aria-hidden="true" className="size-1.5 bg-signal" />
                  {principle}
                </li>
              ))}
            </ul>
          </Tile>

          <ul
            className={cn(
              "grid grid-cols-2 gap-px md:col-span-6 lg:col-span-8",
              figures.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"
            )}
          >
            {figures.map((figure) => (
              <li key={figure.label} className={cn("relative flex flex-col bg-background p-5 md:p-8", hoverTile)}>
                <HoverLine />
                <span className="label text-muted-foreground">{figure.label}</span>
                <NumberTicker
                  value={figure.value}
                  startValue={figure.value > 1000 ? 1990 : 0}
                  useGrouping={false}
                  className="font-display mt-auto block pt-8 text-4xl tracking-[-0.03em] md:text-5xl"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
