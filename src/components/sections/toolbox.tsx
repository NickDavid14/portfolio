import { AwardIcon } from "lucide-react"

import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { certificates, stack } from "@/content/profile"
import { cn } from "@/lib/utils"

const categoryLabels: Record<keyof typeof stack, string> = {
  front: "interfaces",
  back: "servidores e APIs",
  data: "dados e ORM",
  langs: "linguagens",
  tools: "dia a dia",
}

function PackageJson() {
  const entries = Object.entries(stack) as [keyof typeof stack, readonly string[]][]

  return (
    <pre className="overflow-x-auto rounded-3xl bg-terminal p-5 font-mono break-words whitespace-pre-wrap sm:p-7 md:whitespace-pre text-[12px] leading-[1.9] text-code-text shadow-[10px_10px_0_var(--brand)] md:text-sm">
      <code>
        <span className="text-code-muted">{"// package.json — nicolas-david"}</span>
        {"\n{\n  "}
        <span className="text-code-key">&quot;name&quot;</span>: <span className="text-code-string">&quot;nicolas-david&quot;</span>
        {",\n  "}
        <span className="text-code-key">&quot;dependencies&quot;</span>
        {": {\n"}
        {entries.map(([category, items], entryIndex) => (
          <span key={category}>
            {"    "}
            <Tooltip>
              <TooltipTrigger asChild>
                <span className="cursor-help text-code-key underline decoration-dotted underline-offset-4">
                  &quot;{category}&quot;
                </span>
              </TooltipTrigger>
              <TooltipContent>{categoryLabels[category]}</TooltipContent>
            </Tooltip>
            {": ["}
            {items.map((item, itemIndex) => (
              <span key={item}>
                <span className="rounded px-0.5 text-code-string transition-colors hover:bg-code-string hover:text-terminal">
                  &quot;{item}&quot;
                </span>
                {itemIndex < items.length - 1 && ", "}
              </span>
            ))}
            {"]"}
            {entryIndex < entries.length - 1 && ","}
            {"\n"}
          </span>
        ))}
        {"  },\n  "}
        <span className="text-code-key">&quot;devDependencies&quot;</span>
        {": { "}
        <span className="text-code-key">&quot;café&quot;</span>: <span className="text-code-string">&quot;^∞&quot;</span>
        {" }\n}"}
      </code>
    </pre>
  )
}

export function Toolbox() {
  return (
    <section id="stack" className="scroll-mt-20 px-4 py-20 md:px-14 md:py-32">
      <SectionHeading index="04" title={<>Minha <em>caixa de ferramentas</em></>} />

      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <PackageJson />
        </Reveal>

        <div>
          <h3 className="mb-4 font-mono text-xs font-semibold text-brand">certificados</h3>
          <div className="space-y-4">
            {certificates.map((certificate, index) => (
              <Reveal key={certificate.title} delay={index * 0.1}>
                <article
                  className={cn(
                    "relative flex items-center gap-4 rounded-2xl border-2 border-dashed border-foreground px-6 py-5 transition-transform duration-300 hover:translate-x-1.5 hover:rotate-0",
                    index % 2 === 0 ? "-rotate-1" : "rotate-[1.2deg]",
                    "before:absolute before:top-1/2 before:-left-[11px] before:size-5 before:-translate-y-1/2 before:rounded-full before:border-2 before:border-dashed before:border-foreground before:bg-background before:[clip-path:inset(0_0_0_50%)]",
                    "after:absolute after:top-1/2 after:-right-[11px] after:size-5 after:-translate-y-1/2 after:rounded-full after:border-2 after:border-dashed after:border-foreground after:bg-background after:[clip-path:inset(0_50%_0_0)]"
                  )}
                >
                  <AwardIcon className="size-6 shrink-0 text-brand" />
                  <div>
                    <span className="block font-mono text-xs text-muted-foreground">{certificate.issuer}</span>
                    <strong className="text-xl tracking-tight">{certificate.title}</strong>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
