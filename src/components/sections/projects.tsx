import { ArrowUpRightIcon, StarIcon } from "lucide-react"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { profile } from "@/content/profile"
import type { ProjectsResult } from "@/lib/github"

export function Projects({ projects, live, total }: ProjectsResult) {
  return (
    <section id="projetos" className="scroll-mt-20 px-4 py-20 md:px-14 md:py-32">
      <SectionHeading
        index="03"
        title={<>Coisas que <em>construí</em></>}
        action={
          <a
            href={`${profile.links.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-b border-brand font-mono text-xs transition-colors hover:text-brand"
          >
            ver tudo no github ↗
          </a>
        }
      />

      <p className="-mt-7 mb-6 font-mono text-xs text-muted-foreground">
        {live
          ? `// ${projects.length} de ${total} repositórios públicos, direto da API do GitHub`
          : "// destaques da minha trajetória"}
      </p>

      <div className="border-t">
        {projects.map((project, index) => (
          <Reveal key={project.url + project.name} delay={index * 0.05}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[32px_1fr_auto] items-center gap-x-4 gap-y-2 border-b px-1 py-6 transition-all duration-300 hover:bg-foreground hover:px-5 hover:text-background md:grid-cols-[56px_1.1fr_1.4fr_auto] md:gap-6 md:py-7 md:hover:px-7"
            >
              <span className="font-mono text-xs text-brand">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-2xl leading-none font-bold tracking-tight break-words capitalize md:text-4xl">
                {project.name}
              </h3>
              <p className="col-start-2 row-start-2 text-sm text-muted-foreground transition-colors group-hover:text-background/75 md:col-start-auto md:row-start-auto md:text-base">
                {project.description}
              </p>
              <div className="col-start-3 row-start-1 flex items-center justify-end gap-3 md:col-start-auto md:row-start-auto">
                <Badge
                  variant="outline"
                  className="hidden font-mono group-hover:border-background/30 group-hover:text-background sm:inline-flex"
                >
                  {project.language}
                  {project.stars > 0 && (
                    <>
                      <StarIcon />
                      {project.stars}
                    </>
                  )}
                </Badge>
                <ArrowUpRightIcon className="size-6 transition-transform duration-300 group-hover:rotate-45 group-hover:text-brand" />
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
