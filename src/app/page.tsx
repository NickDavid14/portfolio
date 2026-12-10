import { CommandMenuProvider } from "@/components/command-menu"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Projects } from "@/components/sections/projects"
import { StackMarquee } from "@/components/sections/stack-marquee"
import { Timeline } from "@/components/sections/timeline"
import { Toolbox } from "@/components/sections/toolbox"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { getProjects } from "@/lib/github"

export default async function Home() {
  const projects = await getProjects()

  return (
    <CommandMenuProvider>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -inset-1/2 z-50 animate-grain bg-[url('/grain.svg')] opacity-[0.07]"
      />
      <SiteHeader />
      <main>
        <Hero repoCount={projects.total} />
        <StackMarquee />
        <About />
        <Timeline />
        <Projects {...projects} />
        <Toolbox />
        <Contact />
      </main>
      <SiteFooter />
    </CommandMenuProvider>
  )
}
