import type { TechnologyId } from "@/content/stack"

export type ProjectLink = { label: string; href: string }

export type ProjectImage = { src: string; alt: string; caption?: string }

export type Project = {
  id: string
  code: string
  name: string
  period: string
  category: string
  context: string
  note?: string
  contributions: string[]
  stack: (TechnologyId | string)[]
  image: ProjectImage | null
  links: ProjectLink[]
}

export const projects: Project[] = [
  {
    id: "atlas",
    code: "P.01",
    name: "Atlas",
    period: "2026",
    category: "Inteligência em compras públicas",
    context:
      "Gestores públicos e empresas têm dificuldade de enxergar como os municípios compram. O Atlas reúne dados oficiais do TCE-CE e do PNCP para mostrar quanto a prefeitura gasta, de quem compra e quanto fica com microempresas e empresas de pequeno porte da cidade.",
    contributions: [
      "Landing page do projeto, do zero",
      "Front-end e back-end com Next.js, React e TypeScript",
      "API em Node.js com Prisma",
    ],
    stack: ["next", "react", "typescript", "node", "prisma"],
    image: {
      src: "/projects/atlas.png",
      alt: "Página inicial do Atlas: busca por município e painel com gasto em compras e participação de micro e pequenas empresas",
    },
    links: [{ label: "Ver aplicação", href: "https://atlas.amontadavalley.com.br" }],
  },
  {
    id: "amontada-valley",
    code: "P.02",
    name: "Amontada Valley",
    period: "2025 — 2026",
    category: "Site institucional",
    context:
      "O Amontada Valley forma pessoas em tecnologia e empreendedorismo, com cursos de back-end, front-end e data science. O site institucional precisava de uma estrutura mais organizada e fácil de manter.",
    note: "Meu trabalho foi na versão anterior do site. A página no ar hoje é uma versão mais nova, feita depois da minha participação.",
    contributions: [
      "Refatoração completa do site com componentes React",
      "Design no Figma antes da primeira linha de código",
      "Organização da estrutura, do conteúdo e das seções",
    ],
    stack: ["next", "react", "typescript", "tailwind", "figma"],
    image: {
      src: "/projects/amontada-valley.png",
      alt: "Página inicial do site atual do Amontada Valley, escola de tecnologia e empreendedorismo",
      caption: "site atual · versão posterior à minha",
    },
    links: [{ label: "Ver site atual", href: "https://amontadavalley.com.br" }],
  },
  {
    id: "chuva-e-safra",
    code: "P.03",
    name: "Chuva e Safra",
    period: "Em andamento",
    category: "Agronegócio",
    context:
      "Entender como a chuva se relaciona com a produtividade agrícola no Ceará. O Chuva e Safra reúne dados agrícolas e climáticos numa plataforma web com acesso para produtores, técnicos e gestores, apoiando a tomada de decisão.",
    contributions: [
      "Desenvolvimento do front-end com Next.js e TypeScript",
      "Visualizações de dados com Plotly.js",
    ],
    stack: ["next", "typescript", "Plotly.js"],
    image: {
      src: "/projects/chuva-e-safra.webp",
      alt: "Tela de login do Chuva e Safra, com a chamada: entenda como a chuva se relaciona com a produtividade agrícola",
      caption: "tela de acesso",
    },
    links: [],
  },
  {
    id: "xplora",
    code: "P.04",
    name: "Xplora Startup",
    period: "2025",
    category: "Landing page",
    context:
      "A Xplora cria experiências virtuais interativas para que clientes explorem projetos de arquitetura com liberdade. Em fase inicial, a startup precisava de uma presença digital: uma landing page e um perfil no LinkedIn.",
    contributions: [
      "Design da landing page no Figma",
      "Desenvolvimento da página, do Figma ao código",
      "Presença da startup no LinkedIn",
    ],
    stack: ["typescript", "figma"],
    image: {
      src: "/projects/xplora.webp",
      alt: "Landing page da Xplora: mão segurando um celular que mostra um ambiente interno em realidade virtual",
      caption: "landing page",
    },
    links: [],
  },
]
