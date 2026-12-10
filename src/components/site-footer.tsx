import { CommandMenuTrigger } from "@/components/command-menu"
import { profile } from "@/content/profile"

export async function SiteFooter() {
  "use cache"

  return (
    <footer className="flex flex-wrap items-center justify-center gap-4 border-t px-4 py-6 font-mono text-xs text-muted-foreground sm:justify-between md:px-14">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>feito à mão com Next.js, Tailwind e café ☕</span>
      <CommandMenuTrigger label="abrir terminal" />
    </footer>
  )
}
