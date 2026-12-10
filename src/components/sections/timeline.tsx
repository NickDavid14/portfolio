import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { Timeline as TimelineTrack, type TimelineEntry } from "@/components/ui/timeline"
import { commits, type Commit, type DiffLine } from "@/content/profile"
import { cn } from "@/lib/utils"

const diffStyles: Record<DiffLine["type"], { sign: string; className: string }> = {
  add: { sign: "+", className: "text-pop" },
  del: { sign: "-", className: "text-destructive line-through decoration-1" },
  mod: { sign: "~", className: "text-brand" },
}

function CommitCaption({ commit }: { commit: Commit }) {
  return (
    <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
      <span className="font-semibold text-brand">{commit.hash}</span>
      <Badge variant={commit.head ? "default" : "outline"} className="font-mono">
        {commit.branch}
      </Badge>
    </p>
  )
}

function CommitCard({ commit }: { commit: Commit }) {
  return (
    <article className="group rounded-3xl border bg-card p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[8px_8px_0_var(--brand)] md:p-8">
      <time className="font-mono text-xs text-muted-foreground">{commit.period}</time>
      <h4 className="mt-2 font-heading text-2xl leading-tight font-bold tracking-tight md:text-4xl">
        {commit.title}
      </h4>
      <p className="mb-5 text-lg text-muted-foreground md:text-xl">{commit.subtitle}</p>
      <ul className="rounded-xl border bg-background px-4 py-3.5 font-mono text-[13px]">
        {commit.diff.map((line) => {
          const style = diffStyles[line.type]
          return (
            <li key={line.text} className={cn("py-0.5", style.className)}>
              {style.sign} {line.text}
            </li>
          )
        })}
      </ul>
    </article>
  )
}

const entries: TimelineEntry[] = commits.map((commit) => ({
  id: commit.hash,
  title: commit.year,
  highlight: commit.head,
  caption: <CommitCaption commit={commit} />,
  content: <CommitCard commit={commit} />,
}))

export function Timeline() {
  return (
    <section id="trajetoria" className="scroll-mt-20 px-4 py-20 md:px-14 md:py-32">
      <SectionHeading index="02" title={<>git log <em>--minha-trajetória</em></>} />
      <TimelineTrack data={entries} />
    </section>
  )
}
