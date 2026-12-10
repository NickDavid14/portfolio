"use client"

import { motion } from "motion/react"
import { ArrowUpRightIcon, CopyIcon, MailIcon } from "lucide-react"

import { copyEmail } from "@/components/command-menu"
import { GitHubIcon, LinkedInIcon } from "@/components/icons"
import { Button } from "@/components/ui/button"
import { profile } from "@/content/profile"

const socials = [
  { label: "GitHub", href: profile.links.github, icon: GitHubIcon },
  { label: "LinkedIn", href: profile.links.linkedin, icon: LinkedInIcon },
  { label: "E-mail", href: `mailto:${profile.email}`, icon: MailIcon },
]

export function Contact() {
  return (
    <section id="contato" className="scroll-mt-20 px-4 pt-20 pb-24 text-center md:px-14 md:pt-32">
      <p className="font-mono text-xs text-sun">{"// próximo commit?"}</p>

      <motion.h2
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="mt-3 mb-12 text-[clamp(3rem,10vw,8.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em]"
      >
        Bora construir
        <br />
        <em className="font-serif font-normal tracking-tight text-sun">algo juntos?</em>
      </motion.h2>

      <button
        type="button"
        onClick={copyEmail}
        className="group inline-flex flex-col items-center gap-2"
      >
        <span className="border-b-[3px] border-sun pb-1 text-xl font-semibold tracking-tight break-all transition-colors group-hover:text-sun md:text-4xl">
          {profile.email}
        </span>
        <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
          <CopyIcon className="size-3" />
          clique pra copiar
        </span>
      </button>

      <ul className="mt-14 flex flex-wrap justify-center gap-3">
        {socials.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="group/social h-12 rounded-full border-[1.5px] border-foreground px-6 text-base font-semibold hover:bg-foreground hover:text-background"
            >
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
                <Icon className="size-4" />
                {label}
                <ArrowUpRightIcon className="transition-transform group-hover/social:translate-x-0.5 group-hover/social:-translate-y-0.5 group-hover/social:text-sun" />
              </a>
            </Button>
          </li>
        ))}
      </ul>
    </section>
  )
}
