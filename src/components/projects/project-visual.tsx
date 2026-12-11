import Image from "next/image"

import { FigureFrame } from "@/components/graphics/figure-frame"
import type { Project } from "@/content/projects"

export function ProjectVisual({ project, figure }: { project: Project; figure: string }) {
  if (!project.image) {
    return (
      <FigureFrame code={figure} caption="imagem a adicionar">
        <div className="relative grid aspect-11/6 place-items-center bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-size-[2.5rem_2.5rem]">
          <div className="text-center">
            <p className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none tracking-[-0.04em] text-foreground/15 uppercase">
              {project.code}
            </p>
            <p className="label mt-3 text-muted-foreground">espaço reservado para captura do projeto</p>
          </div>
        </div>
      </FigureFrame>
    )
  }

  return (
    <FigureFrame code={figure} caption={project.image.caption ?? project.category}>
      <div className="aspect-11/6 overflow-hidden">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          width={1414}
          height={772}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="size-full object-cover object-top transition-transform duration-700 ease-out group-hover/case:scale-[1.025]"
        />
      </div>
    </FigureFrame>
  )
}
