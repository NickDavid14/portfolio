"use client"

import { useRef, useState } from "react"
import { Dialog as DialogPrimitive } from "radix-ui"
import { ArrowUpRightIcon, XIcon } from "lucide-react"

import { Signature } from "@/components/brand/signature"
import { scrollToSection } from "@/components/navigation/command-menu"
import { navigation, profile } from "@/content/profile"
import { cn } from "@/lib/utils"

export function MobileMenu({ active }: { active: string | null }) {
  const [open, setOpen] = useState(false)
  const pendingSection = useRef<string | null>(null)

  const goTo = (id: string) => {
    pendingSection.current = id
    setOpen(false)
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
      <DialogPrimitive.Trigger
        className="label flex h-9 items-center gap-2 border border-line px-3 text-foreground md:hidden"
        aria-label="Abrir menu"
      >
        <span className="flex flex-col gap-1" aria-hidden="true">
          <span className="h-px w-4 bg-current" />
          <span className="h-px w-2.5 bg-signal" />
        </span>
        menu
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Content
          onCloseAutoFocus={(event) => {
            if (!pendingSection.current) return
            event.preventDefault()
            scrollToSection(pendingSection.current)
            pendingSection.current = null
          }}
          className="fixed inset-0 z-50 flex flex-col bg-background px-5 pt-5 pb-8 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0"
        >
          <div className="flex items-center justify-between">
            <DialogPrimitive.Title className="label text-muted-foreground">Navegação</DialogPrimitive.Title>
            <DialogPrimitive.Close
              className="label flex h-9 items-center gap-2 border border-line px-3 text-foreground"
              aria-label="Fechar menu"
            >
              <XIcon className="size-3.5" />
              fechar
            </DialogPrimitive.Close>
          </div>
          <DialogPrimitive.Description className="sr-only">Escolha uma seção do portfólio</DialogPrimitive.Description>

          <nav aria-label="Seções" className="mt-10 flex-1">
            <ol className="border-t border-line">
              {navigation.map((item, index) => (
                <li key={item.id} className="border-b border-line">
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      event.preventDefault()
                      goTo(item.id)
                    }}
                    aria-current={active === item.id ? "true" : undefined}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className={cn("label", active === item.id ? "text-signal-ink" : "text-muted-foreground")}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-4xl tracking-[-0.03em] uppercase">{item.label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="space-y-4">
            <Signature className="font-display text-sm tracking-[0.02em]" />
            <div className="flex gap-5">
              {[
                { label: "GitHub", href: profile.links.github },
                { label: "LinkedIn", href: profile.links.linkedin },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label inline-flex items-center gap-1 text-muted-foreground"
                >
                  {link.label}
                  <ArrowUpRightIcon className="size-3" />
                </a>
              ))}
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
