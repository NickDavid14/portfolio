import { SiteFooter } from "@/components/layout/site-footer"
import { SiteHeader } from "@/components/layout/site-header"
import { CommandMenuProvider } from "@/components/navigation/command-menu"
import { About } from "@/components/sections/about"
import { Contact } from "@/components/sections/contact"
import { Hero } from "@/components/sections/hero"
import { Journey } from "@/components/sections/journey"
import { Projects } from "@/components/sections/projects"
import { Stack } from "@/components/sections/stack"
import { StackMarquee } from "@/components/sections/stack-marquee"
import { PersonSchema } from "@/components/seo/person-schema"
import { getRepositories } from "@/lib/github"

export default async function Home() {
  const repositories = await getRepositories()

  return (
    <CommandMenuProvider>
      <PersonSchema />
      <SiteHeader />
      <main id="conteudo" className="overflow-x-clip">
        <Hero />
        <StackMarquee />
        <About repoCount={repositories.live ? repositories.total : null} />
        <Stack />
        <Projects {...repositories} />
        <Journey />
        <Contact />
      </main>
      <SiteFooter />
    </CommandMenuProvider>
  )
}
