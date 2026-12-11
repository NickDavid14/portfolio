import { cacheLife } from "next/cache"

import { profile } from "@/content/profile"
import { hiddenRepositories, repositoryDetails, repositoryOrder } from "@/content/repositories"

export type Repository = {
  name: string
  description: string | null
  language: string | null
  url: string
  homepage: string | null
  pushedAt: string
}

type GitHubRepo = {
  name: string
  description: string | null
  language: string | null
  html_url: string
  homepage: string | null
  fork: boolean
  pushed_at: string
}

export type RepositoriesResult = { repositories: Repository[]; total: number; live: boolean }

function rank(name: string) {
  const index = repositoryOrder.indexOf(name)
  return index === -1 ? repositoryOrder.length : index
}

export async function getRepositories(): Promise<RepositoriesResult> {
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

    const listed = repos
      .filter((repo) => !hiddenRepositories.includes(repo.name))
      .map((repo, index) => ({ repo, index }))
      .toSorted((a, b) => rank(a.repo.name) - rank(b.repo.name) || a.index - b.index)
      .map(({ repo }) => {
        const details = repositoryDetails[repo.name] ?? {}
        return {
          name: details.name ?? repo.name.replace(/[-_]/g, " "),
          description: details.description ?? repo.description,
          language: repo.language,
          url: repo.html_url,
          homepage: repo.homepage || null,
          pushedAt: repo.pushed_at,
        }
      })

    return { total: repos.length, live: true, repositories: listed }
  } catch {
    return { repositories: [], total: 0, live: false }
  }
}
