import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/portfolio-data";
import type { GitHubRepoSummary } from "@/lib/portfolio-utils";

interface CachedGitHubPayload {
  fetchedAt: number;
  publicRepos: number;
  followers: number;
  repos: GitHubRepoSummary[];
}

const CACHE_TTL_MS = 1000 * 60 * 15;
let cachedPayload: CachedGitHubPayload | null = null;

export async function GET() {
  const now = Date.now();
  if (cachedPayload && now - cachedPayload.fetchedAt < CACHE_TTL_MS) {
    return NextResponse.json({
      source: "cache",
      publicRepos: cachedPayload.publicRepos,
      followers: cachedPayload.followers,
      repos: cachedPayload.repos,
    });
  }

  const username = process.env.GITHUB_USERNAME || PROFILE.githubUsername;
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "sanjit-majumdar-portfolio",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
        next: { revalidate: 900 },
      }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=30`,
        {
          headers,
          next: { revalidate: 900 },
        }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        {
          source: "fallback",
          publicRepos: 27,
          followers: 10,
          repos: [],
        },
        { status: 200 }
      );
    }

    const userJson = (await userRes.json()) as {
      public_repos?: number;
      followers?: number;
    };
    const reposJson = (await reposRes.json()) as GitHubRepoSummary[];

    const cleanRepos: GitHubRepoSummary[] = Array.isArray(reposJson)
      ? reposJson
          .filter((repo) => repo && !repo.fork)
          .map((repo) => ({
            name: repo.name,
            description: repo.description,
            language: repo.language,
            stargazers_count: repo.stargazers_count ?? 0,
            forks_count: repo.forks_count ?? 0,
            html_url: repo.html_url,
            pushed_at: repo.pushed_at,
            fork: Boolean(repo.fork),
          }))
      : [];

    cachedPayload = {
      fetchedAt: now,
      publicRepos: userJson.public_repos ?? 27,
      followers: userJson.followers ?? 10,
      repos: cleanRepos,
    };

    return NextResponse.json({
      source: "live",
      publicRepos: cachedPayload.publicRepos,
      followers: cachedPayload.followers,
      repos: cachedPayload.repos,
    });
  } catch {
    return NextResponse.json(
      {
        source: "fallback",
        publicRepos: 27,
        followers: 10,
        repos: [],
      },
      { status: 200 }
    );
  }
}
