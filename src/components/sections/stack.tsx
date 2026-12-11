import { Reveal } from "@/components/motion/reveal"
import { SectionHeader } from "@/components/typography/section-header"
import { stackGroups, technologies } from "@/content/stack"

export function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="frame py-24 md:py-36">
      <SectionHeader
        index="02"
        label="Stack"
        titleId="stack-title"
        title="Ferramentas de trabalho"
        aside={`${Object.keys(technologies).length} tecnologias · 4 contextos`}
      />

      <div className="grid border-t border-l border-line sm:grid-cols-2 xl:grid-cols-4">
        {stackGroups.map((group, index) => (
          <Reveal key={group.code} delay={index * 0.06} className="flex flex-col border-r border-b border-line">
            <div className="flex items-center justify-between border-b border-line px-5 py-3">
              <span className="label text-signal-ink">{group.code}</span>
              <span className="label text-muted-foreground">{String(group.items.length).padStart(2, "0")} itens</span>
            </div>
            <div className="flex flex-1 flex-col p-5 md:p-6">
              <h3 className="font-display text-2xl tracking-[-0.02em] uppercase">{group.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{group.context}</p>
              <ul className="mt-8">
                {group.items.map((id) => {
                  const { name, icon: Icon } = technologies[id]
                  return (
                    <li
                      key={id}
                      className="group/item flex items-center gap-3 border-t border-line py-2.5 transition-[padding] duration-300 hover:pl-1.5"
                    >
                      <Icon
                        size={16}
                        aria-hidden="true"
                        className="text-signal-ink"
                      />
                      <span className="text-base tracking-tight">{name}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
