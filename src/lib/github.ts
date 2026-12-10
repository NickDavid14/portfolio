import { cacheLife } from "next/cache"

import { fallbackProjects, profile } from "@/content/profile"

export type Project = {
  name: string
  description: string
  language: string
  url: string
  stars: number
}

type GitHubRepo = {
  name: string
  description: string | null
  language: string | null
  html_url: string
  stargazers_count: number
  fork: boolean
  pushed_at: string
}

export type ProjectsResult = { projects: Project[]; live: boolean; total: number }

export async function getProjects(limit = 6): Promise<ProjectsResult> {
  "use cache"
  cacheLife("hours")

  try {
    const response = await fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?sort=pushed&per_page=50`,
      { headers: { Accept: "application/vnd.github+json" } }
    )
    if (!response.ok) throw new Error(`GitHub respondeu ${response.status}`)

    const repos = ((await response.json()) as GitHubRepo[]).filter(
      (repo) => !repo.fork && repo.name.toLowerCase() !== profile.githubUser.toLowerCase()
    )
    if (repos.length === 0) throw new Error("Nenhum repositório público")

    const projects = repos
      .toSorted(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          Date.parse(b.pushed_at) - Date.parse(a.pushed_at)
      )
      .slice(0, limit)
      .map((repo) => ({
        name: repo.name.replace(/[-_]/g, " "),
        description: repo.description ?? "Projeto no GitHub — dá uma olhada no código.",
        language: repo.language ?? "code",
        url: repo.html_url,
        stars: repo.stargazers_count,
      }))

    return { projects, live: true, total: repos.length }
  } catch {
    return { projects: fallbackProjects, live: false, total: fallbackProjects.length }
  }
}
