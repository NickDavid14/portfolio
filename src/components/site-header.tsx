import Link from "next/link"

import { CommandMenuTrigger } from "@/components/command-menu"
import { LocalClock } from "@/components/local-clock"
import { ThemeToggle } from "@/components/theme-toggle"
import { profile } from "@/content/profile"

const navItems = [
  { href: "#sobre", label: "sobre" },
  { href: "#trajetoria", label: "trajetória" },
  { href: "#projetos", label: "projetos" },
  { href: "#contato", label: "contato" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-14">
        <Link href="#topo" aria-label="Início" className="font-serif text-3xl leading-none italic">
          nd<span className="text-sun not-italic">.</span>
        </Link>

        <nav aria-label="Seções" className="hidden gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group font-mono text-xs transition-colors hover:text-sun"
            >
              <span className="text-sun opacity-0 transition-opacity group-hover:opacity-100">./</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 font-mono text-xs text-muted-foreground sm:flex">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-mint" />
            </span>
            {profile.location} · <LocalClock />
          </span>
          <CommandMenuTrigger className="hidden lg:inline-flex" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
