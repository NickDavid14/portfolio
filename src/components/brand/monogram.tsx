import type { SVGProps } from "react"

export const monogram = {
  width: 88.1,
  height: 53,
  stem: "M0 16.7L4 12.6L13.8 22.2L13.8 51.4L0 51.4Z",
  body: "M6.8 9L15.5 0L59.5 44L74.5 29.8L83.8 39.2L69.8 53L50.3 53Z",
  cap: "M40.5 4.2L74.1 4.2L88.1 20.7L88.1 37.5L69.3 17.2L53.5 17.2Z",
  guides: "M-6 0H94M-6 53H94M-6 12.6H94M-6 40H94M0 -6V59M13.8 -6V59M88.1 -6V59M44 -6V59M50.5 -6V59",
} as const

export const brandColors = { graphite: "#0B0B0B", offwhite: "#F5F5F5", lime: "#B7F34A" } as const

type MonogramProps = SVGProps<SVGSVGElement> & { title?: string; mono?: boolean; guides?: boolean }

export function Monogram({ title, mono = false, guides = false, ...props }: MonogramProps) {
  return (
    <svg
      viewBox={guides ? "-6 -6 100.1 65" : `0 0 ${monogram.width} ${monogram.height}`}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title && <title>{title}</title>}
      {guides && <path d={monogram.guides} fill="none" strokeWidth={0.15} className="stroke-signal-ink/50" />}
      <path d={monogram.stem} />
      <path d={monogram.body} />
      <path d={monogram.cap} className={mono ? undefined : "fill-signal"} />
    </svg>
  )
}
