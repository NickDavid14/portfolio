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

export type Technology = { name: string; icon: IconType }

export const technologies = {
  react: { name: "React", icon: SiReact },
  next: { name: "Next.js", icon: SiNextdotjs },
  typescript: { name: "TypeScript", icon: SiTypescript },
  javascript: { name: "JavaScript", icon: SiJavascript },
  html: { name: "HTML", icon: SiHtml5 },
  css: { name: "CSS", icon: SiCss },
  tailwind: { name: "Tailwind CSS", icon: SiTailwindcss },
  node: { name: "Node.js", icon: SiNodedotjs },
  express: { name: "Express", icon: SiExpress },
  fastify: { name: "Fastify", icon: SiFastify },
  python: { name: "Python", icon: SiPython },
  prisma: { name: "Prisma", icon: SiPrisma },
  supabase: { name: "Supabase", icon: SiSupabase },
  git: { name: "Git", icon: SiGit },
  github: { name: "GitHub", icon: SiGithub },
  vite: { name: "Vite", icon: SiVite },
  figma: { name: "Figma", icon: SiFigma },
} satisfies Record<string, Technology>

export type TechnologyId = keyof typeof technologies

export type StackGroup = {
  code: string
  title: string
  context: string
  items: TechnologyId[]
}

export const stackGroups: StackGroup[] = [
  {
    code: "S.01",
    title: "Frontend",
    context: "Interfaces, componentes e a experiência de quem usa.",
    items: ["typescript", "javascript", "react", "next", "tailwind", "html", "css"],
  },
  {
    code: "S.02",
    title: "Backend",
    context: "APIs, regras de negócio e integração entre sistemas.",
    items: ["node", "express", "fastify", "python"],
  },
  {
    code: "S.03",
    title: "Banco de dados",
    context: "Modelagem, acesso a dados e persistência.",
    items: ["prisma", "supabase"],
  },
  {
    code: "S.04",
    title: "Ferramentas",
    context: "Versionamento, build e design antes do código.",
    items: ["git", "github", "vite", "figma"],
  },
]

export const marqueeTechnologies = Object.values(technologies)
