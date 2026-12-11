import { Monogram } from "@/components/brand/monogram"
import { CommandMenuTrigger } from "@/components/navigation/command-menu"
import { profile, site } from "@/content/profile"

export async function SiteFooter() {
  "use cache"

  return (
    <footer className="frame border-t border-line py-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Monogram className="h-8 w-auto" />
          <p className="label text-muted-foreground">{site.tagline.join(" · ")}</p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <p className="label text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}
          </p>
          <CommandMenuTrigger label="abrir terminal" />
          <a href="#topo" className="label text-muted-foreground transition-colors hover:text-foreground">
            voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
