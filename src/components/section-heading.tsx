import type { ReactNode } from "react"

type SectionHeadingProps = {
  index: string
  title: ReactNode
  action?: ReactNode
}

export function SectionHeading({ index, title, action }: SectionHeadingProps) {
  return (
    <header className="mb-12 flex flex-wrap items-baseline gap-4 border-b-2 border-foreground pb-4">
      <span className="font-mono text-xs text-muted-foreground">{index}</span>
      <h2 className="text-4xl leading-none font-bold tracking-tighter md:text-7xl [&_em]:font-serif [&_em]:font-normal [&_em]:text-sun">
        {title}
      </h2>
      {action && <div className="ml-auto">{action}</div>}
    </header>
  )
}
