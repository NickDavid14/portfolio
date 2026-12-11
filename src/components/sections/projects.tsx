import { ArrowUpRightIcon } from "lucide-react"

import { ProjectCase } from "@/components/projects/project-case"
import { RepositoryIndex } from "@/components/projects/repository-index"
import { SectionHeader } from "@/components/typography/section-header"
import { ActionLink } from "@/components/ui/action-link"
import { profile } from "@/content/profile"
import { projects } from "@/content/projects"
import type { RepositoriesResult } from "@/lib/github"

export function Projects({ repositories, live }: RepositoriesResult) {
  return (
    <section id="projetos" aria-labelledby="projetos-title" className="frame py-24 md:py-36">
      <SectionHeader
        index="03"
        label="Projetos"
        titleId="projetos-title"
        title="O que construí"
        aside={`${String(projects.length).padStart(2, "0")} casos em destaque`}
      />

      <div className="space-y-20 md:space-y-32">
        {projects.map((project, index) => (
          <ProjectCase key={project.id} project={project} index={index} />
        ))}
      </div>

      <div className="mt-24 md:mt-36">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-display text-2xl tracking-[-0.02em] uppercase md:text-3xl">Outros repositórios</h3>
            <p className="label mt-2 text-muted-foreground">
              {live
                ? `${repositories.length} repositórios públicos · atualizado pela API do GitHub`
                : "lista indisponível no momento"}
            </p>
          </div>
          <ActionLink href={`${profile.links.github}?tab=repositories`} variant="quiet" external>
            Ver todos no GitHub
            <ArrowUpRightIcon />
          </ActionLink>
        </div>
        {live && <RepositoryIndex repositories={repositories} />}
      </div>
    </section>
  )
}
