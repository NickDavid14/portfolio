"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { toast } from "sonner"
import { CopyIcon, CornerDownRightIcon, MoonStarIcon, TerminalIcon } from "lucide-react"

import { GitHubIcon, LinkedInIcon } from "@/components/brand/social-icons"
import { useTheme } from "@/components/providers/theme-provider"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { navigation, profile } from "@/content/profile"
import { cn } from "@/lib/utils"

type CommandMenuContextValue = { open: () => void }

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null)

export function useCommandMenu() {
  const context = useContext(CommandMenuContext)
  if (!context) throw new Error("useCommandMenu precisa estar dentro de CommandMenuProvider")
  return context
}

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    toast.success("E-mail copiado", { description: profile.email })
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const { toggleTheme } = useTheme()

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const typing = event.target instanceof HTMLElement && event.target.closest("input, textarea")
      const isShortcut = (event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "`" && !typing)
      if (!isShortcut) return
      event.preventDefault()
      setIsOpen((current) => !current)
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [])

  const run = useCallback((action: () => void) => {
    setIsOpen(false)
    action()
  }, [])

  const value = useMemo(() => ({ open: () => setIsOpen(true) }), [])

  return (
    <CommandMenuContext.Provider value={value}>
      {children}
      <CommandDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title="Terminal do portfólio"
        description="Navegue pelo site ou execute um comando"
      >
        <Command>
          <CommandInput placeholder="digite um comando… (ex: projetos, github, tema)" />
          <CommandList className="font-mono">
            <CommandEmpty>comando não encontrado. tente &quot;contato&quot;.</CommandEmpty>
            <CommandGroup heading="cd ./seções">
              {navigation.map((item, index) => (
                <CommandItem key={item.id} value={item.label} onSelect={() => run(() => scrollToSection(item.id))}>
                  <CornerDownRightIcon />
                  {item.label}
                  <CommandShortcut>{String(index + 1).padStart(2, "0")}</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="open ./links">
              <CommandItem
                value="github"
                onSelect={() => run(() => window.open(profile.links.github, "_blank", "noopener,noreferrer"))}
              >
                <GitHubIcon />
                GitHub
              </CommandItem>
              <CommandItem
                value="linkedin"
                onSelect={() => run(() => window.open(profile.links.linkedin, "_blank", "noopener,noreferrer"))}
              >
                <LinkedInIcon />
                LinkedIn
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="exec">
              <CommandItem value="copiar email contato" onSelect={() => run(copyEmail)}>
                <CopyIcon />
                Copiar e-mail
              </CommandItem>
              <CommandItem value="alternar tema dark light" onSelect={() => run(toggleTheme)}>
                <MoonStarIcon />
                Alternar tema
              </CommandItem>
              <CommandItem
                value="sudo contratar"
                onSelect={() =>
                  run(() => toast("permissão negada.", { description: "mas dá pra me contratar sem sudo" }))
                }
              >
                <TerminalIcon />
                sudo contratar-nicolas
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </CommandMenuContext.Provider>
  )
}

export function CommandMenuTrigger({ className, label = "terminal" }: { className?: string; label?: string }) {
  const { open } = useCommandMenu()
  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        "label inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
    >
      <TerminalIcon className="size-3.5" />
      {label}
      <kbd className="hidden border border-line px-1.5 py-0.5 text-[10px] sm:inline">Ctrl K</kbd>
    </button>
  )
}
