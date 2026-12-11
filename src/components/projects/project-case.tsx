import { ArrowUpRightIcon } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { ProjectVisual } from "@/components/projects/project-visual"
import { ActionLink } from "@/components/ui/action-link"
import type { Project } from "@/content/projects"
import { technologies, type TechnologyId } from "@/content/stack"
import { cn } from "@/lib/utils"

function technologyName(id: string) {
  return id in technologies ? technologies[id as TechnologyId].name : id
}

export function ProjectCase({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1
  const titleId = `projeto-${project.id}`

  return (
    <article aria-labelledby={titleId} className="group/case grid gap-8 border-t border-line pt-8 lg:grid-cols-12 lg:gap-x-6 md:pt-10">
      <Reveal className={cn("lg:col-span-7", reversed && "lg:order-2 lg:col-start-6")}>
        <ProjectVisual project={project} figure={`fig. ${project.code.slice(2)}`} />
      </Reveal>

      <Reveal delay={0.1} className={cn("flex flex-col lg:col-span-5", reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
        <div className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground">
          <span className="text-signal-ink">{project.code}</span>
          <span>{project.period}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
        </div>

        <h3 id={titleId} className="font-display mt-4 text-[clamp(2rem,4.5vw,3.5rem)] leading-[0.95] tracking-[-0.035em] uppercase">
          {project.name}
        </h3>

        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{project.context}</p>

        {project.note && (
          <p className="mt-5 border-l-2 border-signal py-1 pl-4 text-sm leading-relaxed">
            <span className="label mb-1 block text-signal-ink">Observação</span>
            {project.note}
          </p>
        )}

        <div className="mt-8">
          <h4 className="label text-muted-foreground">Minha contribuição</h4>
          <ul className="mt-3 border-t border-line">
            {project.contributions.map((item) => (
              <li key={item} className="flex gap-3 border-b border-line py-2.5 text-base tracking-tight">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-signal" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul aria-label="Tecnologias" className="mt-6 flex flex-wrap gap-1.5">
          {project.stack.map((id) => (
            <li key={id} className="label border border-line px-2 py-1 text-muted-foreground">
              {technologyName(id)}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-5 lg:mt-auto lg:pt-8">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <ActionLink key={link.href} href={link.href} variant="quiet" external>
                {link.label}
                <ArrowUpRightIcon className="group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5" />
              </ActionLink>
            ))
          ) : (
            <span className="label text-muted-foreground">sem link público</span>
          )}
        </div>
      </Reveal>
    </article>
  )
}
