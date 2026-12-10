"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react"
import { toast } from "sonner"
import {
  BriefcaseIcon,
  CodeIcon,
  CopyIcon,
  FolderGit2Icon,
  MailIcon,
  MoonStarIcon,
  TerminalIcon,
  UserIcon,
} from "lucide-react"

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
import { Button } from "@/components/ui/button"
import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { useTheme } from "@/components/theme-provider"
import { palettes } from "@/content/palettes"
import { profile } from "@/content/profile"
import { cn } from "@/lib/utils"

type CommandMenuContextValue = { open: () => void }

const CommandMenuContext = createContext<CommandMenuContextValue | null>(null)

export function useCommandMenu() {
  const context = useContext(CommandMenuContext)
  if (!context) throw new Error("useCommandMenu precisa estar dentro de CommandMenuProvider")
  return context
}

const sections = [
  { id: "sobre", label: "Sobre mim", icon: UserIcon },
  { id: "trajetoria", label: "Trajetória", icon: BriefcaseIcon },
  { id: "projetos", label: "Projetos", icon: FolderGit2Icon },
  { id: "stack", label: "Caixa de ferramentas", icon: CodeIcon },
  { id: "contato", label: "Contato", icon: MailIcon },
]

export async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    toast.success("E-mail copiado!", { description: profile.email })
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const { toggleTheme, palette, setPalette } = useTheme()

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
          <CommandInput placeholder="digite um comando… (ex: contato, github, tema)" />
          <CommandList className="font-mono">
            <CommandEmpty>comando não encontrado. tente &quot;contato&quot;.</CommandEmpty>
            <CommandGroup heading="cd ./seções">
              {sections.map(({ id, label, icon: Icon }) => (
                <CommandItem
                  key={id}
                  value={label}
                  onSelect={() => run(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }))}
                >
                  <Icon />
                  {label}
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
            <CommandGroup heading="set --paleta">
              {palettes.map((item) => (
                <CommandItem
                  key={item.id}
                  value={`paleta ${item.name} ${item.description}`}
                  onSelect={() => run(() => setPalette(item.id))}
                >
                  <span className="flex -space-x-1">
                    {item.swatch.slice(0, 3).map((color) => (
                      <span key={color} className="size-3 rounded-full ring-1 ring-background" style={{ backgroundColor: color }} />
                    ))}
                  </span>
                  {item.name}
                  {palette === item.id && <CommandShortcut>atual</CommandShortcut>}
                </CommandItem>
              ))}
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
                <CommandShortcut>◐</CommandShortcut>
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
    <Button variant="outline" size="sm" onClick={open} className={cn("gap-2 font-mono text-xs", className)}>
      <TerminalIcon />
      {label}
      <kbd className="rounded border bg-muted px-1.5 text-[10px] text-muted-foreground">Ctrl K</kbd>
    </Button>
  )
}
