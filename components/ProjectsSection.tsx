"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  GitFork,
  Search,
  Star,
  X,
} from "lucide-react";
import {
  INITIAL_PROJECTS,
  PROFILE,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from "@/lib/portfolio-data";
import {
  filterProjects,
  formatShortDate,
  getCategoryCounts,
  mergeGitHubMetadata,
  type GitHubRepoSummary,
} from "@/lib/portfolio-utils";

interface ProjectsSectionProps {
  onSelectProject: (project: PortfolioProject) => void;
}

export default function ProjectsSection({
  onSelectProject,
}: ProjectsSectionProps) {
  const [projects, setProjects] = useState<PortfolioProject[]>(INITIAL_PROJECTS);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [publicRepoCount, setPublicRepoCount] = useState<number>(27);

  useEffect(() => {
    let active = true;
    const username = encodeURIComponent(PROFILE.githubUsername);
    const headers = { Accept: "application/vnd.github+json" };

    Promise.all([
      fetch(`https://api.github.com/users/${username}`, { headers }).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=pushed&per_page=30`,
        { headers }
      ).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(
        ([userData, reposData]: [
          { public_repos?: number } | null,
          GitHubRepoSummary[] | null,
        ]) => {
          if (!active) return;
          if (userData && typeof userData.public_repos === "number") {
            setPublicRepoCount(userData.public_repos);
          }
          if (Array.isArray(reposData) && reposData.length > 0) {
            setProjects((prev) => mergeGitHubMetadata(prev, reposData));
          }
        }
      )
      .catch(() => {
        // Curated portfolio projects remain visible without disruption
      });

    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => getCategoryCounts(projects), [projects]);
  const filteredProjects = useMemo(
    () => filterProjects(projects, activeCategory, searchQuery),
    [projects, activeCategory, searchQuery]
  );

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D1017] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              04. Selected Work &amp; Open Source
            </p>
            <h2
              style={{ textWrap: "balance" }}
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F1419] dark:text-white sm:text-4xl"
            >
              Production architecture and public engineering builds.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
              Highlights from enterprise .NET/Angular systems alongside active
              TypeScript, C#, and full-stack repositories from{" "}
              <span className="font-mono text-sm tabular-nums text-[#0F1419] dark:text-zinc-100">
                {publicRepoCount}
              </span>{" "}
              public repos on GitHub.
            </p>
          </div>

          <a
            href={PROFILE.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline underline-offset-4 sm:whitespace-nowrap shrink-0"
          >
            <span>Browse all repositories on GitHub</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Filter Bar & Search */}
        <div className="mt-10 flex flex-col gap-4 border-y border-zinc-200 dark:border-zinc-800 py-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                    isSelected
                      ? "bg-[#0F1419] dark:bg-white text-white dark:text-[#0F1419]"
                      : "bg-zinc-100 dark:bg-[#141824] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/80 dark:hover:bg-[#1D2333]"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected
                        ? "text-zinc-300 dark:text-zinc-600"
                        : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    {counts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by stack or keyword..."
              aria-label="Filter projects by stack or keyword"
              className="h-10 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#11141D] pl-9 pr-9 text-sm text-[#0F1419] dark:text-zinc-100 placeholder:text-zinc-400 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Empty Filter State */}
        {filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#11141D] px-6 py-14 text-center">
            <p className="font-display text-lg font-semibold text-[#0F1419] dark:text-white">
              No projects match &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Try clearing your keyword filter or switching back to all
              disciplines.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
              }}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {/* Featured Editorial Showcase Grid */}
            {featuredProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                  <article
                    key={project.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#11141D] transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                  >
                    {project.image && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900">
                        <Image
                          src={project.image}
                          alt={project.imageAlt ?? project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                            {project.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {project.updatedAt
                              ? formatShortDate(project.updatedAt)
                              : project.year}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-bold tracking-tight text-[#0F1419] dark:text-white text-balance">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {project.summary}
                        </p>

                        {project.metrics && (
                          <p className="mt-3 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                            {project.metrics}
                          </p>
                        )}
                      </div>

                      <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                          {project.stack.join(" · ")}
                        </p>
                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#0F1419] dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                          >
                            <span>Inspect Details</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </button>

                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`View ${project.title} source on GitHub`}
                              className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-[#0F1419] dark:hover:text-white transition-colors"
                            >
                              GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Enterprise Case Studies & Public Repositories */}
            {secondaryProjects.length > 0 && (
              <div>
                {featuredProjects.length > 0 && (
                  <p className="mb-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                    Enterprise Systems &amp; Public Repositories
                  </p>
                )}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {secondaryProjects.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#11141D] p-6 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span>
                            {project.language ?? project.category}
                          </span>
                          <span className="font-mono tabular-nums">
                            {project.updatedAt
                              ? formatShortDate(project.updatedAt)
                              : project.year}
                          </span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-bold text-[#0F1419] dark:text-white text-balance">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {project.summary}
                        </p>

                        {project.metrics && (
                          <p className="mt-3 font-mono text-xs text-[#1D4ED8] dark:text-[#60A5FA]">
                            {project.metrics}
                          </p>
                        )}
                      </div>

                      <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-4">
                        <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="truncate">
                            {project.stack.slice(0, 3).join(" · ")}
                          </span>
                          {(project.stars ?? 0) > 0 && (
                            <span className="inline-flex items-center gap-2 font-mono tabular-nums shrink-0">
                              <span className="inline-flex items-center gap-1">
                                <Star className="h-3.5 w-3.5" aria-hidden="true" />
                                {project.stars}
                              </span>
                              {(project.forks ?? 0) > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <GitFork
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  {project.forks}
                                </span>
                              )}
                            </span>
                          )}
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex min-h-[40px] items-center gap-1 text-sm font-semibold text-[#0F1419] dark:text-white hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                          >
                            <span>Inspect Details</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>

                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open ${project.title} repository on GitHub`}
                              className="text-xs font-medium text-zinc-500 dark:text-zinc-400 hover:text-[#0F1419] dark:hover:text-white transition-colors"
                            >
                              Repository
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
