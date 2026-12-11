import { Marquee } from "@/components/ui/marquee"
import { marqueeTechnologies, type Technology } from "@/content/stack"

function TechItem({ name, icon: Icon }: Technology) {
  return (
    <div className="group/tech flex items-center gap-3 px-2 py-1 text-muted-foreground transition-[color,transform] duration-300 ease-out hover:scale-105 hover:text-foreground">
      <Icon size={20} aria-hidden="true" className="transition-colors duration-300 group-hover/tech:text-signal-ink" />
      <span className="font-display text-base tracking-[-0.01em] whitespace-nowrap uppercase md:text-lg">{name}</span>
    </div>
  )
}

export function StackMarquee() {
  return (
    <div className="relative border-y border-line py-3">
      <Marquee
        pauseOnHover
        repeat={2}
        aria-label="Tecnologias que eu uso"
        className="py-2 [--duration:55s] [--gap:2.5rem]"
      >
        {marqueeTechnologies.map((tech) => (
          <TechItem key={tech.name} {...tech} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-linear-to-r from-background md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-linear-to-l from-background md:w-32" />
    </div>
  )
}
