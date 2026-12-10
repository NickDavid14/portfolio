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
      <h2 className="text-4xl leading-[0.95] font-bold tracking-tighter text-balance md:text-6xl xl:text-7xl [&_em]:inline-block [&_em]:not-italic [&_em]:text-brand">
        {title}
      </h2>
      {action && <div className="ml-auto">{action}</div>}
    </header>
  )
}
