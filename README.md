# Nicolas David — Portfólio

**Veja no ar:** [nicolasdavid.vercel.app](https://nicolasdavid.vercel.app)

Este repositório guarda o meu **portfólio pessoal**: o lugar onde eu conto quem sou, por onde passei e o que ando construindo como desenvolvedor de software.

Sou estudante de **Engenharia de Computação na UFC**, em Sobral, e técnico em informática, com experiência em **front-end e full-stack** em projetos como Atlas, Amontada Valley, Chuva e Safra e Xplora Startup.

## Identidade visual

O conceito é **Estrutura: precisão, construção, geometria e personalidade**.

- **Monograma ND**, construído em blocos retos sobre uma grade de 31 × 20 unidades.
- **Paleta:**

  | Nome | Cor |
  | --- | --- |
  | Graphite Black | `#0B0B0B` |
  | Off White | `#F5F5F5` |
  | Electric Lime | `#B7F34A` (a cor de assinatura) |
  | Steel Gray | `#6B7280` |
  | Deep Graphite | `#202522` |

  O preto predomina e o verde aparece só onde importa.
- **Assinatura:** `NICOLAS DAVID —`, com um traço fino em verde.
- **Linguagem:** editorial, com grade, linhas finas, numeração e coordenadas.

## O que tem aqui

- **Hero:** o nome como protagonista, o traço verde e o monograma numa prancha técnica.
- **Sobre:** quem eu sou, minha formação e como trabalho.
- **Stack:** Frontend, Backend, Banco de dados e Ferramentas.
- **Projetos:** estudos de caso de Atlas, Amontada Valley, Chuva e Safra e Xplora, cada um com contexto, contribuição e tecnologias. Embaixo, os repositórios públicos, carregados da API do GitHub com cache de uma hora.
- **Trajetória:** as etapas em ordem, do técnico ao Atlas, mais as certificações.
- **Contato:** e-mail com cópia em um clique, GitHub e LinkedIn.
- **Terminal:** aperte `Ctrl K` (ou `` ` ``) para navegar pelo site por comandos.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components) + React 19 |
| Linguagem | TypeScript |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com) |
| Componentes | [shadcn/ui](https://ui.shadcn.com) (Radix) e [Magic UI](https://magicui.design) |
| Tipografia | Archivo (variável, com eixo de largura) e IBM Plex Mono |
| Logos | [Simple Icons](https://simpleicons.org) via `@icons-pack/react-simple-icons` |
| Animações | [Motion](https://motion.dev), respeitando `prefers-reduced-motion` |
| Extras | [cmdk](https://cmdk.paco.me) no terminal, [Sonner](https://sonner.emilkowal.ski) nos avisos, [Lucide](https://lucide.dev) nos ícones |

## Estrutura

```
src/
├── app/                 layout, página, estilos, ícone, imagem de compartilhamento, sitemap e robots
├── components/
│   ├── brand/           monograma, assinatura e ícones sociais
│   ├── graphics/        grade, marcas de corte e molduras
│   ├── layout/          header, footer, relógio e link de acessibilidade
│   ├── motion/          animações de entrada
│   ├── navigation/      terminal, menu mobile, tema e seção ativa
│   ├── projects/        estudo de caso e índice de repositórios
│   ├── providers/       tema e preferências de movimento
│   ├── sections/        uma seção da página por arquivo
│   ├── seo/             dados estruturados (JSON-LD)
│   ├── typography/      cabeçalhos de seção e rótulos
│   └── ui/              componentes base
├── content/             textos, projetos e stack
└── lib/                 integração com a API do GitHub e utilitários
```

Para mudar textos e trajetória, edite `src/content/profile.ts`. Os projetos ficam em `src/content/projects.ts` e a stack em `src/content/stack.ts`. As capturas dos projetos ficam em `public/projects/`.

## Rodando localmente

```bash
npm install
npm run dev
```

Depois é só abrir [http://localhost:3000](http://localhost:3000).

## Contato

- GitHub: [github.com/NickDavid14](https://github.com/NickDavid14)
- LinkedIn: [linkedin.com/in/nicolas-david-aab005300](https://www.linkedin.com/in/nicolas-david-aab005300/)
- E-mail: nickdavid.dev@gmail.com
