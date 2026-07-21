import { CalendarClock, CircleDot, Star } from "lucide-react";
import { fetchGitHubRepository } from "@/lib/github";
import { formatDate } from "@/lib/utils";

export async function GitHubRepositoryInfo({ repositoryName }: { repositoryName: string }) {
  const repo = await fetchGitHubRepository(repositoryName);
  return (
    <div className="github-info">
      <div><strong>{repo.name}</strong><div>{repo.description}</div></div>
      <div className="github-meta">
        {repo.language ? <span><CircleDot size={14} />{repo.language}</span> : null}
        <span><Star size={14} />{repo.stars}</span>
        {repo.updatedAt ? <span><CalendarClock size={14} />{formatDate(repo.updatedAt)}</span> : null}
      </div>
    </div>
  );
}
