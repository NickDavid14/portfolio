import { ArrowUpRightIcon } from "lucide-react"

import type { Repository } from "@/lib/github"

const dateFormatter = new Intl.DateTimeFormat("pt-BR", { month: "2-digit", year: "numeric" })

export function RepositoryIndex({ repositories }: { repositories: Repository[] }) {
  return (
    <ol className="border-t border-line">
      {repositories.map((repository, index) => (
        <li
          key={repository.url}
          className="group relative grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 border-b border-line py-4 transition-colors hover:bg-foreground/4 md:grid-cols-[3rem_1.2fr_2fr_6rem_5rem_4rem_auto] md:gap-x-6 md:px-2"
        >
          <span className="label text-muted-foreground">R.{String(index + 1).padStart(2, "0")}</span>
          <a
            href={repository.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg tracking-tight capitalize transition-colors after:absolute after:inset-0 group-hover:text-signal-ink"
          >
            {repository.name}
            <span className="sr-only"> no GitHub</span>
          </a>
          <span className="col-start-2 row-start-2 text-sm text-muted-foreground md:col-start-auto md:row-start-auto">
            {repository.description ?? "Sem descrição"}
          </span>
          <span className="label hidden text-muted-foreground md:block">{repository.language ?? "—"}</span>
          <time dateTime={repository.pushedAt} className="label hidden text-muted-foreground md:block">
            {dateFormatter.format(new Date(repository.pushedAt))}
          </time>
          <span className="col-start-2 row-start-3 md:col-start-auto md:row-start-auto">
            {repository.homepage && (
              <a
                href={repository.homepage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir o site de ${repository.name}`}
                className="label relative z-10 text-signal-ink underline-offset-4 hover:underline"
              >
                site ↗
              </a>
            )}
          </span>
          <ArrowUpRightIcon
            aria-hidden="true"
            className="col-start-3 row-start-1 size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground md:col-start-auto md:row-start-auto"
          />
        </li>
      ))}
    </ol>
  )
}
