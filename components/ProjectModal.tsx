"use client";

import { useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, GitFork, Star, X } from "lucide-react";
import type { PortfolioProject } from "@/lib/portfolio-data";
import { formatShortDate } from "@/lib/portfolio-utils";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#11141D]/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              {project.updatedAt ? formatShortDate(project.updatedAt) : project.year}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {project.image && (
            <div className="relative mb-6 aspect-[16/9] w-full overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
              <Image
                src={project.image}
                alt={project.imageAlt ?? project.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                referrerPolicy="no-referrer"
                className="object-cover"
              />
            </div>
          )}

          <h3
            id="project-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[#0F1419] dark:text-white"
          >
            {project.title}
          </h3>

          <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {project.summary}
          </p>

          {project.metrics && (
            <p className="mt-4 font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              {project.metrics}
            </p>
          )}

          <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Engineering &amp; Architecture Notes
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.architectureNotes.map((note) => (
                <li
                  key={note}
                  className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-zinc-200 dark:border-zinc-800 pt-5">
            <h4 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
              Technologies Used
            </h4>
            <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
              {project.stack.join(" · ")}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <div className="flex items-center gap-4 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
              {project.language && <span>Language: {project.language}</span>}
              {(project.stars ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.stars}
                </span>
              )}
              {(project.forks ?? 0) > 0 && (
                <span className="inline-flex items-center gap-1">
                  <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                  {project.forks}
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
                >
                  <span>View on GitHub</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
