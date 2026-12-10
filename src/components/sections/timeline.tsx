import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Badge } from "@/components/ui/badge"
import { commits, type Commit, type DiffLine } from "@/content/profile"
import { cn } from "@/lib/utils"

const diffStyles: Record<DiffLine["type"], { sign: string; className: string }> = {
  add: { sign: "+", className: "text-mint" },
  del: { sign: "-", className: "text-destructive line-through decoration-1" },
  mod: { sign: "~", className: "text-sun" },
}

function CommitNode({ commit }: { commit: Commit }) {
  return (
    <span
      className={cn(
        "relative z-10 mt-1.5 size-4 border-[3px] border-foreground bg-background",
        commit.root ? "rounded-[3px]" : "rounded-full",
        commit.head && "border-sun bg-sun shadow-[0_0_0_6px_var(--sun-soft)]"
      )}
    />
  )
}

function CommitEntry({ commit }: { commit: Commit }) {
  return (
    <li className="group grid grid-cols-[24px_1fr] gap-3 md:grid-cols-[40px_1fr] md:gap-5">
      <div className="relative flex justify-center">
        <span className="absolute inset-y-0 w-0.5 bg-foreground/25 group-first:top-3.5 group-last:bottom-[calc(100%-14px)]" />
        <CommitNode commit={commit} />
      </div>

      <Reveal className="pb-12">
        <p className="mb-2 flex flex-wrap items-center gap-2.5 font-mono text-xs text-muted-foreground">
          <span className="font-semibold text-sun">{commit.hash}</span>
          <Badge variant={commit.head ? "default" : "outline"} className="font-mono">
            {commit.branch}
          </Badge>
          <time>{commit.period}</time>
        </p>
        <h3 className="mb-3 text-2xl leading-tight font-bold tracking-tight md:text-4xl">
          {commit.title}
          <small className="block font-serif text-[0.72em] font-normal tracking-normal text-muted-foreground italic">
            {commit.subtitle}
          </small>
        </h3>
        <ul className="rounded-xl border bg-card px-4 py-3.5 font-mono text-[13px] transition-transform duration-300 group-hover:translate-x-1">
          {commit.diff.map((line) => {
            const style = diffStyles[line.type]
            return (
              <li key={line.text} className={cn("py-0.5", style.className)}>
                {style.sign} {line.text}
              </li>
            )
          })}
        </ul>
      </Reveal>
    </li>
  )
}

export function Timeline() {
  return (
    <section id="trajetoria" className="scroll-mt-20 px-4 py-20 md:px-14 md:py-32">
      <SectionHeading index="02" title={<>git log <em>--minha-trajetória</em></>} />
      <ol className="max-w-4xl">
        {commits.map((commit) => (
          <CommitEntry key={commit.hash} commit={commit} />
        ))}
      </ol>
    </section>
  )
}
