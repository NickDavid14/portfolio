import type { Metadata, Viewport } from "next"
import { Archivo, IBM_Plex_Mono, Sora } from "next/font/google"

import { SkipLink } from "@/components/layout/skip-link"
import { MotionProvider } from "@/components/providers/motion-provider"
import { ThemeProvider, themeInitScript } from "@/components/providers/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { hero, profile, site } from "@/content/profile"
import "./globals.css"

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
})

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
})

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
})

const title = `${profile.name} — ${profile.role}`

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${profile.name}` },
  description: `${hero.statement} ${hero.context}`,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Engenharia de Computação",
    "UFC Sobral",
    "Desenvolvedor de software",
    "Front-end",
    "Full-stack",
    "React",
    "Next.js",
    "TypeScript",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: profile.name,
    title,
    description: hero.statement,
  },
  twitter: { card: "summary_large_image", title, description: hero.statement },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark light",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`dark ${sora.variable} ${archivo.variable} ${plexMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        <ThemeProvider>
          <MotionProvider>
            <TooltipProvider delayDuration={150}>
              <SkipLink />
              {children}
              <Toaster position="bottom-center" />
            </TooltipProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
