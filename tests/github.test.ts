import { describe, expect, it, vi } from "vitest";
import { fetchGitHubRepository } from "@/lib/github";

describe("GitHub integration", () => {
  it("maps public API data", async () => {
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ name: "stockflow-comercios", description: "Gestión", language: "TypeScript", stargazers_count: 3, updated_at: "2026-07-20T00:00:00Z", html_url: "https://github.com/emmanuel-jaime/stockflow-comercios" }) });
    const repository = await fetchGitHubRepository("stockflow-comercios", fetcher as unknown as typeof fetch);
    expect(repository).toMatchObject({ name: "stockflow-comercios", stars: 3, source: "github" });
  });

  it("uses local content when the API fails", async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error("offline"));
    const repository = await fetchGitHubRepository("stockflow-comercios", fetcher as unknown as typeof fetch);
    expect(repository.source).toBe("local");
    expect(repository.url).toContain("github.com/emmanuel-jaime");
  });
});
