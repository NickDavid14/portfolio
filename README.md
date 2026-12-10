# Nicolas David — Portfólio

**Veja no ar:** [nicolasdavid.vercel.app](https://nicolasdavid.vercel.app)

Este repositório guarda o meu **portfólio pessoal**: o lugar onde eu conto quem sou, por onde passei e o que ando construindo como desenvolvedor de software.

Sou estudante de **Engenharia de Computação na UFC** e técnico em informática, com experiência em **front-end e full-stack** em projetos como Atlas, Amontada Valley e Xplora Startup.

## O que tem aqui

- **Hero:** meu nome animado letra por letra, uma polaroid que dá pra arrastar e números que contam sozinhos.
- **Sobre mim:** quem eu sou, como trabalho e os idiomas que falo.
- **`git log` da minha trajetória:** experiências e formação contadas como commits.
- **Projetos:** carregados da API do GitHub no servidor, com cache de uma hora.
- **Caixa de ferramentas:** minha stack em formato de `package.json`, mais os certificados.
- **Contato:** e-mail com cópia em um clique, GitHub e LinkedIn.
- **Terminal:** aperte `Ctrl K` (ou `` ` ``) para navegar pelo site por comandos

## Stack

| Camada | Tecnologias |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Cache Components) + React 19 |
| Linguagem | TypeScript |
| Estilo | [Tailwind CSS 4](https://tailwindcss.com) |
| Componentes | [shadcn/ui](https://ui.shadcn.com) (Radix), [Magic UI](https://magicui.design) e [Aceternity UI](https://ui.aceternity.com) |
| Tipografia | Funnel Display, Funnel Sans e JetBrains Mono |
| Logos | [Simple Icons](https://simpleicons.org) via `@icons-pack/react-simple-icons` |
| Animações | [Motion](https://motion.dev) |
| Extras | [cmdk](https://cmdk.paco.me) no terminal, [Sonner](https://sonner.emilkowal.ski) nos avisos, [Lucide](https://lucide.dev) nos ícones |

## Estrutura

```
src/
├── app/                 layout, página e estilos globais
├── components/
│   ├── sections/        uma seção da página por arquivo
│   └── ui/              componentes do shadcn/ui e do Magic UI
├── content/profile.ts   todos os textos e dados do portfólio
└── lib/                 integração com a API do GitHub e utilitários
```

Para mudar textos, experiências ou a stack, basta editar `src/content/profile.ts`.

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
