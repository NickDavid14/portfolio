"use client"

import { motion } from "motion/react"
import { TerminalIcon } from "lucide-react"

import { Monogram } from "@/components/brand/monogram"
import { useCommandMenu } from "@/components/navigation/command-menu"
import { IconButton } from "@/components/navigation/icon-button"
import { MobileMenu } from "@/components/navigation/mobile-menu"
import { ThemeToggle } from "@/components/navigation/theme-toggle"
import { useActiveSection, useScrolled } from "@/components/navigation/use-active-section"
import { navigation, profile } from "@/content/profile"
import { cn } from "@/lib/utils"

const sectionIds = navigation.map((item) => item.id)
const spring = { type: "spring", stiffness: 260, damping: 32 } as const

export function SiteHeader() {
  const active = useActiveSection(sectionIds)
  const scrolled = useScrolled()
  const { open } = useCommandMenu()

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 px-3 md:px-6">
      <motion.div
        initial={false}
        animate={{
          maxWidth: scrolled ? 1040 : 1680,
          marginTop: scrolled ? 10 : 0,
          paddingTop: scrolled ? 6 : 16,
          paddingBottom: scrolled ? 6 : 16,
          paddingLeft: scrolled ? 10 : 8,
          paddingRight: scrolled ? 6 : 8,
        }}
        transition={spring}
        className="pointer-events-auto relative isolate mx-auto flex w-full items-center justify-between gap-3"
      >
        <motion.div
          aria-hidden="true"
          initial={false}
          animate={{ opacity: scrolled ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0 -z-10 rounded-sm border border-line bg-background/85 backdrop-blur-md"
        />

        <a href="#topo" aria-label={`${profile.name}, voltar ao início`} className="group flex shrink-0 items-center gap-3">
          <Monogram className="h-6 w-auto text-foreground transition-transform duration-300 group-hover:-translate-y-0.5" />
          <span className="hidden text-sm font-semibold tracking-tight uppercase sm:block md:hidden lg:block">{profile.name}</span>
        </a>

        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center">
            {navigation.map((item, index) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative flex items-baseline gap-1.5 px-3 py-2 text-sm transition-colors",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span className="label text-[10px] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-px h-0.5 bg-signal"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <ThemeToggle />
          <IconButton onClick={open} label="Abrir terminal" tooltip="terminal · Ctrl K" className="hidden sm:grid">
            <TerminalIcon />
          </IconButton>
          <MobileMenu active={active} />
        </div>
      </motion.div>
    </header>
  )
}
