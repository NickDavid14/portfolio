import { MessageCircleIcon, PuzzleIcon, TimerIcon, ZapIcon } from "lucide-react"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { languages, softSkills } from "@/content/profile"

const skillIcons = [MessageCircleIcon, TimerIcon, PuzzleIcon, ZapIcon]

function Highlight({ children }: { children: string }) {
  return (
    <mark className="[background:linear-gradient(transparent_58%,var(--brand-soft)_58%)] px-0.5 text-inherit">
      {children}
    </mark>
  )
}

export function About() {
  return (
    <section id="sobre" className="scroll-mt-20 px-4 py-20 md:px-14 md:py-32">
      <SectionHeading index="01" title={<>Sobre <em>mim</em></>} />

      <div className="grid items-start gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <Reveal>
          <p className="text-2xl leading-[1.32] tracking-tight md:text-4xl">
            Comecei no <Highlight>técnico em informática</Highlight> e não parei mais. Hoje curso{" "}
            <Highlight>Engenharia de Computação na UFC</Highlight> e construo produtos web de ponta a ponta. Sou{" "}
            <strong>proativo</strong>, <strong>analítico</strong> e do tipo que pergunta &quot;por quê?&quot; antes de
            sair codando — gosto de organização, de trabalho em equipe e de entregar coisa bem feita.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <Card className="gap-0 rounded-3xl border py-0 ring-0">
            <CardContent className="p-7">
              <h3 className="mb-3 font-mono text-xs font-semibold text-brand">fora do editor</h3>
              <ul className="mb-8">
                {softSkills.map((skill, index) => {
                  const Icon = skillIcons[index]
                  return (
                    <li key={skill} className="flex items-center gap-3 border-b border-dashed py-2.5 last:border-0">
                      <Icon className="size-4 text-brand" />
                      {skill}
                    </li>
                  )
                })}
              </ul>

              <h3 className="mb-4 font-mono text-xs font-semibold text-brand">idiomas</h3>
              <ul className="space-y-4">
                {languages.map((language) => (
                  <li key={language.name}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span>{language.name}</span>
                      <span className="font-mono text-xs text-muted-foreground">{language.label}</span>
                    </div>
                    <Progress value={language.level} className="h-1.5 bg-border" />
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  )
}
