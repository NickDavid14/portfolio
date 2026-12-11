"use client"

import { ArrowUpRightIcon, CopyIcon } from "lucide-react"

import { Signature } from "@/components/brand/signature"
import { GitHubIcon, LinkedInIcon } from "@/components/brand/social-icons"
import { Reveal } from "@/components/motion/reveal"
import { copyEmail } from "@/components/navigation/command-menu"
import { profile } from "@/content/profile"

const channels = [
  { code: "E.01", label: "E-mail", value: "Escrever um e-mail", href: `mailto:${profile.email}`, icon: null },
  { code: "E.02", label: "GitHub", value: `@${profile.githubUser}`, href: profile.links.github, icon: GitHubIcon },
  { code: "E.03", label: "LinkedIn", value: "Nicolas David", href: profile.links.linkedin, icon: LinkedInIcon },
]

export function Contact() {
  return (
    <section id="contato" aria-labelledby="contato-title" className="frame pt-24 pb-16 md:pt-36 md:pb-24">
      <div className="flex items-center gap-4 border-t border-line-strong pt-4">
        <span className="label text-signal-ink">05</span>
        <span className="label text-muted-foreground">Contato</span>
      </div>

      <div className="mt-10 grid gap-14 md:grid-cols-12 md:gap-x-6">
        <div className="md:col-span-7">
          <Reveal>
            <h2
              id="contato-title"
              className="font-display text-[clamp(2.75rem,9vw,8rem)] leading-[0.88] tracking-[-0.045em] uppercase"
            >
              Vamos construir algo?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Aberto a oportunidades, projetos e boas conversas sobre engenharia e software.
            </p>
            <button
              type="button"
              onClick={copyEmail}
              className="group mt-10 inline-flex max-w-full flex-col items-start gap-2 text-left"
            >
              <span className="border-b-2 border-signal pb-1 text-xl font-semibold tracking-tight break-all transition-colors group-hover:text-signal-ink md:text-3xl">
                {profile.email}
              </span>
              <span className="label flex items-center gap-1.5 text-muted-foreground">
                <CopyIcon className="size-3" />
                clique para copiar
              </span>
            </button>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="md:col-span-4 md:col-start-9 md:self-end">
          <ul className="border-t border-line">
            {channels.map(({ code, label, value, href, icon: Icon }) => (
              <li key={code}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 border-b border-line py-4 transition-[padding] duration-300 hover:pl-2"
                >
                  <span className="label w-10 text-muted-foreground">{code}</span>
                  <span className="flex-1">
                    <span className="label block text-muted-foreground">{label}</span>
                    <span className="mt-0.5 flex items-center gap-2 text-base tracking-tight break-all">
                      {Icon && <Icon className="size-3.5 shrink-0" />}
                      {value}
                    </span>
                  </span>
                  <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal-ink" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <div className="mt-24 flex flex-col gap-3 border-t border-line pt-6 md:mt-32 md:flex-row md:items-center md:justify-between">
        <Signature className="font-display text-[clamp(1.5rem,4vw,2.75rem)] tracking-[-0.025em]" />
        <p className="label text-muted-foreground">
          {profile.city} · {profile.coordinates}
        </p>
      </div>
    </section>
  )
}
