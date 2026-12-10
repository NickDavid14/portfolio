import {
  SiCss,
  SiExpress,
  SiFastify,
  SiFigma,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
  type IconType,
} from "@icons-pack/react-simple-icons"

import { Marquee } from "@/components/ui/marquee"

type Tech = { name: string; icon: IconType; brandColor: boolean }

const technologies: Tech[] = [
  { name: "React", icon: SiReact, brandColor: true },
  { name: "Next.js", icon: SiNextdotjs, brandColor: false },
  { name: "TypeScript", icon: SiTypescript, brandColor: true },
  { name: "JavaScript", icon: SiJavascript, brandColor: true },
  { name: "Node.js", icon: SiNodedotjs, brandColor: true },
  { name: "Express", icon: SiExpress, brandColor: false },
  { name: "Fastify", icon: SiFastify, brandColor: false },
  { name: "Prisma", icon: SiPrisma, brandColor: false },
  { name: "Supabase", icon: SiSupabase, brandColor: true },
  { name: "Tailwind CSS", icon: SiTailwindcss, brandColor: true },
  { name: "Python", icon: SiPython, brandColor: true },
  { name: "HTML", icon: SiHtml5, brandColor: true },
  { name: "CSS", icon: SiCss, brandColor: true },
  { name: "Git", icon: SiGit, brandColor: true },
  { name: "GitHub", icon: SiGithub, brandColor: false },
  { name: "Vite", icon: SiVite, brandColor: true },
  { name: "Figma", icon: SiFigma, brandColor: true },
]

function TechCard({ name, icon: Icon, brandColor }: Tech) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border bg-background px-5 py-3.5 shadow-sm transition-transform duration-300 ease-out hover:scale-105">
      <Icon size={26} color={brandColor ? "default" : "currentColor"} aria-hidden="true" />
      <span className="font-heading text-lg font-semibold tracking-tight whitespace-nowrap">{name}</span>
    </div>
  )
}

export function StackMarquee() {
  return (
    <div className="relative my-8 -rotate-[1.6deg] scale-[1.03] bg-ink py-5">
      <Marquee pauseOnHover repeat={2} aria-label="Tecnologias que eu uso" className="py-3 [--duration:45s] [--gap:1rem]">
        {technologies.map((tech) => (
          <TechCard key={tech.name} {...tech} />
        ))}
      </Marquee>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-ink" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-ink" />
    </div>
  )
}
