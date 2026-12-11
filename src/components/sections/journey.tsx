import { Reveal } from "@/components/motion/reveal"
import { SectionHeader } from "@/components/typography/section-header"
import { Timeline, type TimelineEntry } from "@/components/ui/timeline"
import { certificates, journey, type JourneyStep } from "@/content/profile"

function StepCard({ step }: { step: JourneyStep }) {
  return (
    <Reveal>
      <article className="border-t border-line pt-5">
        <div className="label flex flex-wrap items-center gap-3 text-muted-foreground">
          <time>{step.period}</time>
          {step.current && <span className="bg-signal px-1.5 py-0.5 text-graphite">atual</span>}
        </div>
        <h3 className="font-display mt-3 text-2xl leading-tight tracking-[-0.025em] uppercase md:text-3xl">
          {step.place}
        </h3>
        <p className="mt-1 text-lg text-muted-foreground">{step.role}</p>
        <ul className="mt-5 space-y-1.5 font-mono text-sm">
          {step.learnings.map((learning) => (
            <li key={learning} className="flex gap-3">
              <span aria-hidden="true" className="text-signal-ink">
                +
              </span>
              {learning}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

const chronological = journey.toReversed()

const entries: TimelineEntry[] = chronological.map((step, index) => ({
  id: step.id,
  marker: `Etapa ${String(index + 1).padStart(2, "0")} / ${String(chronological.length).padStart(2, "0")}`,
  title: step.year,
  highlight: step.current,
  content: <StepCard step={step} />,
}))

export function Journey() {
  return (
    <section id="trajetoria" aria-labelledby="trajetoria-title" className="frame py-24 md:py-36">
      <SectionHeader
        index="04"
        label="Trajetória"
        titleId="trajetoria-title"
        title="Evolução, etapa por etapa"
        aside="2023 → hoje"
      />

      <Timeline data={entries} />

      <div className="mt-10 grid gap-6 border-t border-line pt-8 md:grid-cols-12 md:gap-x-6">
        <h3 className="label text-muted-foreground md:col-span-4 md:pl-12">Certificações</h3>
        <ul className="grid gap-px bg-line sm:grid-cols-3 md:col-span-7 md:col-start-6">
          {certificates.map((certificate, index) => (
            <li key={certificate.title} className="bg-background p-5">
              <span className="label text-signal-ink">C.{String(index + 1).padStart(2, "0")}</span>
              <p className="mt-4 text-lg leading-tight tracking-tight">{certificate.title}</p>
              <p className="label mt-2 text-muted-foreground">{certificate.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
