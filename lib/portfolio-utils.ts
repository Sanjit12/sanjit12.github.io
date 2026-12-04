import type { PortfolioProject, ProjectCategory } from "./portfolio-data";

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  pushed_at: string;
  fork: boolean;
}

export interface ContactSubmissionInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactSubmissionInput, string>>;
  sanitized: ContactSubmissionInput;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory,
  searchQuery = ""
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory =
      category === "All" || project.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchable = [
      project.title,
      project.summary,
      project.category,
      project.language ?? "",
      ...project.stack,
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });
}

export function getCategoryCounts(
  projects: PortfolioProject[]
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    "Architecture & .NET": 0,
    TypeScript: 0,
    "Full-Stack & Mobile": 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function mergeGitHubMetadata(
  projects: PortfolioProject[],
  repos: GitHubRepoSummary[]
): PortfolioProject[] {
  if (!Array.isArray(repos) || repos.length === 0) {
    return projects;
  }

  const repoMap = new Map<string, GitHubRepoSummary>();
  for (const repo of repos) {
    if (!repo || repo.fork || typeof repo.name !== "string") continue;
    repoMap.set(repo.name.toLowerCase(), repo);
  }

  return projects.map((project) => {
    if (!project.repoName) return project;
    const match = repoMap.get(project.repoName.toLowerCase());
    if (!match) return project;

    return {
      ...project,
      stars: match.stargazers_count,
      forks: match.forks_count,
      language: match.language ?? project.language,
      repoUrl: match.html_url || project.repoUrl,
      updatedAt: match.pushed_at
        ? match.pushed_at.slice(0, 10)
        : project.updatedAt,
    };
  });
}

export function validateContactInput(
  input: Partial<ContactSubmissionInput>
): ContactValidationResult {
  const sanitized: ContactSubmissionInput = {
    name: typeof input.name === "string" ? input.name.trim() : "",
    email: typeof input.email === "string" ? input.email.trim() : "",
    subject: typeof input.subject === "string" ? input.subject.trim() : "",
    message: typeof input.message === "string" ? input.message.trim() : "",
  };

  const errors: Partial<Record<keyof ContactSubmissionInput, string>> = {};

  if (sanitized.name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (sanitized.name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!sanitized.email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(sanitized.email) || sanitized.email.length > 180) {
    errors.email = "Please enter a valid email address.";
  }

  if (sanitized.subject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }

  if (sanitized.message.length < 10) {
    errors.message = "Please include a short message (at least 10 characters).";
  } else if (sanitized.message.length > 2500) {
    errors.message = "Message must be 2,500 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

export function formatShortDate(isoDate?: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function buildMailtoHref(
  recipientEmail: string,
  input: ContactSubmissionInput
): string {
  const subject = input.subject || `Portfolio Inquiry from ${input.name}`;
  const bodyLines = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    "",
    input.message,
  ];
  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, "%20")}`;
}
