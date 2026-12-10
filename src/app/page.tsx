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
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden opacity-[0.07]">
        <div className="absolute -inset-1/2 animate-grain bg-[url('/grain.svg')]" />
      </div>
      <SiteHeader />
      <main className="overflow-x-clip">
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
