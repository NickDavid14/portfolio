"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { TerminalIcon } from "lucide-react"
import { toast } from "sonner"

import { useCommandMenu } from "@/components/command-menu"
import { LocalClock } from "@/components/local-clock"
import { useTheme } from "@/components/theme-provider"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { palettes } from "@/content/palettes"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "sobre", label: "sobre" },
  { id: "trajetoria", label: "trajetória" },
  { id: "projetos", label: "projetos" },
  { id: "contato", label: "contato" },
]

const sectionIds = navItems.map((item) => item.id)

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActive(ids.includes(visible.target.id) ? visible.target.id : null)
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    ;["topo", ...ids].forEach((id) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

function useScrolled(threshold = 40) {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, "change", (current) => setScrolled(current > threshold))

  return scrolled
}

function PaletteButton() {
  const { palette, setPalette } = useTheme()
  const currentIndex = palettes.findIndex((item) => item.id === palette)
  const current = palettes[currentIndex]

  const cycle = () => {
    const next = palettes[(currentIndex + 1) % palettes.length]
    setPalette(next.id)
    toast(`Paleta ${next.name}`, { description: next.description })
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" onClick={cycle} aria-label="Trocar paleta de cores" className="rounded-full">
          <span className="flex -space-x-1.5">
            {current.swatch.slice(0, 3).map((color) => (
              <span
                key={color}
                className="size-3 rounded-full ring-2 ring-background transition-colors duration-500"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>paleta: {current.name}</TooltipContent>
    </Tooltip>
  )
}

export function SiteHeader() {
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled()
  const { open } = useCommandMenu()
  const spring = { type: "spring", stiffness: 260, damping: 32 } as const

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={spring}
      className="pointer-events-none fixed inset-x-0 top-0 z-40 px-4 md:px-8"
    >
      <motion.div
        initial={false}
        animate={{
          maxWidth: scrolled ? 920 : 1600,
          marginTop: scrolled ? 12 : 0,
          paddingTop: scrolled ? 6 : 18,
          paddingBottom: scrolled ? 6 : 18,
          paddingLeft: scrolled ? 6 : 0,
          paddingRight: scrolled ? 6 : 0,
        }}
        transition={spring}
        className="pointer-events-auto relative isolate mx-auto flex w-full items-center justify-between gap-2"
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 -z-10 rounded-full border bg-background/80 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl"
        />

        <a
          href="#topo"
          aria-label="Voltar ao início"
          className="group flex h-9 shrink-0 items-center gap-2 rounded-full bg-foreground pr-3.5 pl-1.5 text-background"
        >
          <span className="grid size-6 place-items-center rounded-full bg-brand font-heading text-[11px] font-bold text-white transition-transform duration-500 group-hover:rotate-360">
            nd
          </span>
          <span className="hidden font-mono text-[11px] sm:inline">
            <LocalClock />
          </span>
        </a>

        <nav aria-label="Seções" className="hidden items-center md:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive ? "text-background" : "text-muted-foreground hover:text-foreground"
                )}
              >
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-foreground"
                      transition={{ type: "spring", stiffness: 400, damping: 34 }}
                    />
                  )}
                </AnimatePresence>
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <PaletteButton />
          <ThemeToggle />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon-sm" onClick={open} aria-label="Abrir terminal" className="rounded-full">
                <TerminalIcon />
              </Button>
            </TooltipTrigger>
            <TooltipContent>terminal · Ctrl K</TooltipContent>
          </Tooltip>
        </div>
      </motion.div>
    </motion.header>
  )
}
