export const profile = {
  name: "Nicolas David",
  firstName: "Nicolas",
  lastName: "David",
  role: "Desenvolvedor de Software",
  location: "Ceará, BR",
  timeZone: "America/Fortaleza",
  email: "nickdavid.dev@gmail.com",
  avatar: "https://avatars.githubusercontent.com/u/163487840",
  githubUser: "NickDavid14",
  links: {
    github: "https://github.com/NickDavid14",
    linkedin: "https://www.linkedin.com/in/nicolas-david-aab005300/",
  },
} as const

export const heroFacts = [
  { label: "agora", value: "Eng. de Computação @ UFC" },
  { label: "foco", value: "Front-end & Full-stack" },
  { label: "stack", value: "React · Next.js · TS · Node" },
] as const

export const softSkills = [
  "Comunicação clara",
  "Gestão de tempo",
  "Resolução de problemas",
  "Proatividade",
] as const

export const languages = [
  { name: "Português", level: 100, label: "nativo" },
  { name: "Inglês", level: 62, label: "intermediário" },
  { name: "Espanhol", level: 30, label: "básico" },
] as const

export type DiffLine = { type: "add" | "del" | "mod"; text: string }

export type Commit = {
  hash: string
  branch: string
  period: string
  title: string
  subtitle: string
  diff: DiffLine[]
  head?: boolean
  root?: boolean
}

export const commits: Commit[] = [
  {
    hash: "a7f3c21",
    branch: "HEAD → atlas",
    period: "08/2026 – 11/2026",
    title: "Atlas",
    subtitle: "Desenvolvimento full-stack",
    head: true,
    diff: [
      { type: "add", text: "landing page do projeto, do zero" },
      { type: "add", text: "front-end e back-end com Next.js, React e TypeScript" },
      { type: "add", text: "API em Node.js com Prisma" },
    ],
  },
  {
    hash: "e19b04d",
    branch: "ufc",
    period: "2026 – 2030",
    title: "Universidade Federal do Ceará",
    subtitle: "Engenharia de Computação",
    diff: [
      { type: "add", text: "começo da graduação" },
      { type: "mod", text: "em andamento, compilando conhecimento" },
    ],
  },
  {
    hash: "5cd2e88",
    branch: "amontada-valley",
    period: "10/2025 – 12/2025 · 2026",
    title: "Amontada Valley",
    subtitle: "Front-end → Full-stack",
    diff: [
      { type: "del", text: "página antiga" },
      { type: "add", text: "refatoração completa com componentes React" },
      { type: "add", text: "design no Figma antes da primeira linha de código" },
      { type: "add", text: "formação em desenvolvimento full-stack" },
    ],
  },
  {
    hash: "0b9a4f1",
    branch: "estágio",
    period: "07/2025 – 10/2025",
    title: "Xplora Startup",
    subtitle: "Estágio técnico · Front-end",
    diff: [
      { type: "add", text: "landing page da startup" },
      { type: "add", text: "design da página no Figma" },
      { type: "add", text: "presença da startup no LinkedIn" },
    ],
  },
  {
    hash: "1n1t000",
    branch: "main",
    period: "2023 – 2025",
    title: "EEEP Luiz Gonzaga Fonseca Mota",
    subtitle: "Técnico em Informática",
    root: true,
    diff: [{ type: "add", text: "git init — o primeiro commit de tudo" }],
  },
]

export const stack = {
  front: ["React", "Next.js", "Tailwind CSS", "HTML/CSS"],
  back: ["Node.js", "Express", "Fastify"],
  data: ["Prisma", "Supabase"],
  langs: ["TypeScript", "JavaScript", "Python"],
  tools: ["Git", "GitHub", "Vite", "Figma"],
} as const

export const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Prisma",
  "Tailwind",
  "Fastify",
  "Supabase",
  "Figma",
  "Python",
] as const

export const certificates = [
  { issuer: "Rocketseat", title: "T5 — Fullstack" },
  { issuer: "AWS Academy", title: "Cloud Foundations" },
  { issuer: "Google", title: "Cybersecurity Professional" },
] as const

export const fallbackProjects = [
  {
    name: "Atlas",
    description: "Plataforma full-stack: landing page, front e back com Next.js, TypeScript e Prisma.",
    language: "TypeScript",
    url: profile.links.github,
    stars: 0,
  },
  {
    name: "Amontada Valley",
    description: "Refatoração completa da página com componentes React e design no Figma.",
    language: "React",
    url: profile.links.github,
    stars: 0,
  },
  {
    name: "Xplora Startup",
    description: "Landing page da startup, do Figma ao deploy.",
    language: "Front-end",
    url: profile.links.github,
    stars: 0,
  },
]
