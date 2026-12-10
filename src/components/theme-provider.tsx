"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react"

import { defaultPalette, palettes, type PaletteId } from "@/content/palettes"

export type Theme = "light" | "dark"

type ThemeContextValue = {
  resolvedTheme: Theme
  palette: PaletteId
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  setPalette: (palette: PaletteId) => void
}

const THEME_KEY = "theme"
const PALETTE_KEY = "palette"
const DARK_QUERY = "(prefers-color-scheme: dark)"
const paletteIds: readonly string[] = palettes.map((palette) => palette.id)

const ThemeContext = createContext<ThemeContextValue | null>(null)

export const themeInitScript = `(() => {
  try {
    const root = document.documentElement;
    const stored = localStorage.getItem("${THEME_KEY}");
    const theme = stored === "light" || stored === "dark" ? stored : matchMedia("${DARK_QUERY}").matches ? "dark" : "light";
    root.classList.toggle("dark", theme === "dark");
    root.style.colorScheme = theme;
    const palette = localStorage.getItem("${PALETTE_KEY}");
    if (${JSON.stringify(paletteIds)}.includes(palette)) root.dataset.palette = palette;
  } catch {}
})()`

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark")
  document.documentElement.style.colorScheme = theme
}

function persist(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {}
}

function subscribeToRoot(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-palette"] })
  return () => observer.disconnect()
}

const getTheme = (): Theme => (document.documentElement.classList.contains("dark") ? "dark" : "light")
const getPalette = (): PaletteId => {
  const current = document.documentElement.dataset.palette
  return paletteIds.includes(current ?? "") ? (current as PaletteId) : defaultPalette
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const resolvedTheme = useSyncExternalStore(subscribeToRoot, getTheme, () => "light" as const)
  const palette = useSyncExternalStore(subscribeToRoot, getPalette, () => defaultPalette)

  useEffect(() => {
    const media = matchMedia(DARK_QUERY)
    const followSystem = (event: MediaQueryListEvent) => {
      if (!localStorage.getItem(THEME_KEY)) applyTheme(event.matches ? "dark" : "light")
    }
    media.addEventListener("change", followSystem)
    return () => media.removeEventListener("change", followSystem)
  }, [])

  const setTheme = useCallback((theme: Theme) => {
    applyTheme(theme)
    persist(THEME_KEY, theme)
  }, [])

  const setPalette = useCallback((next: PaletteId) => {
    document.documentElement.dataset.palette = next
    persist(PALETTE_KEY, next)
  }, [])

  const value = useMemo(
    () => ({
      resolvedTheme,
      palette,
      setTheme,
      setPalette,
      toggleTheme: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
    }),
    [resolvedTheme, palette, setTheme, setPalette]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme precisa estar dentro de ThemeProvider")
  return context
}
