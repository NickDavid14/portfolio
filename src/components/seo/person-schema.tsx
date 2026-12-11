import { profile, site } from "@/content/profile"

const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  url: site.url,
  image: `${site.url}${profile.avatar}`,
  email: `mailto:${profile.email}`,
  jobTitle: profile.shortRole,
  address: { "@type": "PostalAddress", addressLocality: "Sobral", addressRegion: "CE", addressCountry: "BR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Federal do Ceará" },
  knowsAbout: ["Engenharia de Computação", "Desenvolvimento de software", "React", "Next.js", "TypeScript", "Node.js"],
  sameAs: [profile.links.github, profile.links.linkedin],
}

export function PersonSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
    />
  )
}
