export const site = {
  url: "https://nicolasdavid.vercel.app",
  tagline: ["Engineering", "Software", "Innovation"],
} as const

export const profile = {
  name: "Nicolas David",
  fullName: "Nicolas David Alves dos Santos",
  initials: "ND",
  role: "Engenharia de Computação e Desenvolvimento de Software",
  shortRole: "Desenvolvedor de software",
  city: "Sobral, CE",
  coordinates: "3.69°S · 40.35°W",
  photoPlace: "Amontada, CE",
  email: "nickdavid.dev@gmail.com",
  avatar: "/images/nicolas-david.webp",
  githubUser: "NickDavid14",
  links: {
    github: "https://github.com/NickDavid14",
    linkedin: "https://www.linkedin.com/in/nicolas-david-aab005300/",
  },
} as const

export const hero = {
  statement: "Construo software com lógica de engenharia: entender o problema, estruturar a solução e fazer funcionar.",
  context: "Estudante de Engenharia de Computação na UFC, em Sobral. Front-end e full-stack com React, Next.js e TypeScript.",
} as const

export const about = {
  paragraphs: [
    "Comecei a programar no técnico em informática, em 2023, e não parei mais. Hoje curso Engenharia de Computação na Universidade Federal do Ceará, em Sobral, e divido o tempo entre a graduação e projetos reais de software.",
    "Gosto da parte que vem antes do código: entender o problema, perguntar por quê e desenhar a estrutura. Depois, gosto de ver a solução funcionando nas mãos de quem usa, seja uma landing page, um painel de dados ou uma API.",
    "Não sei tudo, e é isso que me move: construir, testar, ajustar e evoluir a cada projeto.",
  ],
  facts: [
    { label: "Formação", value: "Engenharia de Computação · UFC Sobral", detail: "2026 — 2030" },
    { label: "Base técnica", value: "Técnico em Informática · EEEP Luiz Gonzaga Fonseca Mota", detail: "2023 — 2025" },
    { label: "Foco", value: "Front-end e full-stack", detail: "React · Next.js · TypeScript · Node.js" },
    { label: "Idiomas", value: "Português nativo · Inglês intermediário · Espanhol básico", detail: null },
  ],
  principles: ["Comunicação clara", "Gestão de tempo", "Resolução de problemas", "Proatividade"],
} as const

export const stats = [
  { label: "Projetos profissionais", value: 3 },
  { label: "Certificações", value: 3 },
  { label: "Código desde", value: 2023 },
] as const

export type JourneyStep = {
  id: string
  period: string
  year: string
  place: string
  role: string
  learnings: string[]
  current?: boolean
}

export const journey: JourneyStep[] = [
  {
    id: "atlas",
    year: "2026",
    period: "08/2026 — 11/2026",
    place: "Atlas",
    role: "Desenvolvimento full-stack",
    current: true,
    learnings: [
      "Landing page do projeto, do zero",
      "Front-end e back-end com Next.js, React e TypeScript",
      "API em Node.js com Prisma",
    ],
  },
  {
    id: "ufc",
    year: "2026",
    period: "2026 — 2030",
    place: "Universidade Federal do Ceará · Sobral",
    role: "Engenharia de Computação",
    learnings: ["Início da graduação", "Em andamento"],
  },
  {
    id: "amontada-valley",
    year: "2025",
    period: "10/2025 — 12/2025 · 2026",
    place: "Amontada Valley",
    role: "Front-end → Full-stack",
    learnings: [
      "Refatoração completa do site com componentes React",
      "Design no Figma antes da primeira linha de código",
      "Formação em desenvolvimento full-stack",
    ],
  },
  {
    id: "xplora",
    year: "2025",
    period: "07/2025 — 10/2025",
    place: "Xplora Startup",
    role: "Estágio técnico · Front-end",
    learnings: ["Landing page da startup", "Design da página no Figma", "Presença da startup no LinkedIn"],
  },
  {
    id: "eeep",
    year: "2023",
    period: "2023 — 2025",
    place: "EEEP Luiz Gonzaga Fonseca Mota",
    role: "Técnico em Informática",
    learnings: ["Primeiro contato com programação", "Base em lógica, web e desenvolvimento"],
  },
]

export const certificates = [
  { issuer: "Rocketseat", title: "T5 — Fullstack" },
  { issuer: "AWS Academy", title: "Cloud Foundations" },
  { issuer: "Google", title: "Cybersecurity Professional" },
] as const

export const navigation = [
  { id: "sobre", label: "Sobre" },
  { id: "stack", label: "Stack" },
  { id: "projetos", label: "Projetos" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "contato", label: "Contato" },
] as const

export type SectionId = (typeof navigation)[number]["id"]
