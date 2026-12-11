"use client"

import { MoonIcon, SunIcon } from "lucide-react"

import { useTheme } from "@/components/providers/theme-provider"
import { IconButton } from "@/components/navigation/icon-button"

export function ThemeToggle() {
  const { resolvedTheme, toggleTheme } = useTheme()
  const next = resolvedTheme === "dark" ? "claro" : "escuro"

  return (
    <IconButton onClick={toggleTheme} label={`Mudar para o tema ${next}`} tooltip="tema">
      <SunIcon className="hidden dark:block" />
      <MoonIcon className="dark:hidden" />
    </IconButton>
  )
}
