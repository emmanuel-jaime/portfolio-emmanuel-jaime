import { siteConfig } from "@/data/site";

export type GitHubRepository = {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  updatedAt: string;
  url: string;
  source: "github" | "local";
};

const localFallback: Record<string, GitHubRepository> = {
  "portfolio-emmanuel-jaime": {
    name: "portfolio-emmanuel-jaime",
    description: "Portfolio profesional de Enrique Emmanuel Jaime.",
    language: "TypeScript",
    stars: 0,
    updatedAt: "",
    url: `${siteConfig.github}/portfolio-emmanuel-jaime`,
    source: "local",
  },
  "stockflow-comercios": {
    name: "stockflow-comercios",
    description: "Sistema integral de gestión para comercios.",
    language: "TypeScript",
    stars: 0,
    updatedAt: "",
    url: `${siteConfig.github}/stockflow-comercios`,
    source: "local",
  },
};

type GitHubApiRepository = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  html_url: string;
};

export async function fetchGitHubRepository(
  repositoryName: string,
  fetcher: typeof fetch = fetch,
): Promise<GitHubRepository> {
  const fallback = localFallback[repositoryName] ?? {
    name: repositoryName,
    description: null,
    language: null,
    stars: 0,
    updatedAt: "",
    url: `${siteConfig.github}/${repositoryName}`,
    source: "local" as const,
  };

  if (process.env.NODE_ENV === "development") return fallback;

  if (!siteConfig.featuredRepositories.includes(repositoryName as (typeof siteConfig.featuredRepositories)[number])) {
    return fallback;
  }

  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const response = await fetcher(
      `https://api.github.com/repos/${siteConfig.githubUsername}/${repositoryName}`,
      { headers, next: { revalidate: 3600 }, signal: AbortSignal.timeout(4000) },
    );
    if (!response.ok) return fallback;
    const data = (await response.json()) as GitHubApiRepository;
    return {
      name: data.name,
      description: data.description,
      language: data.language,
      stars: data.stargazers_count,
      updatedAt: data.updated_at,
      url: data.html_url,
      source: "github",
    };
  } catch {
    return fallback;
  }
}
