"use client";

import { ArrowUp, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/lib/portfolio-data";

interface FooterProps {
  theme: "light" | "dark";
  onToggleTheme: (next: "light" | "dark") => void;
  onOpenResume: () => void;
}

export default function Footer({
  theme,
  onToggleTheme,
  onOpenResume,
}: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D1017]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div>
          <p className="font-display text-sm font-bold text-[#0F1419] dark:text-white">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.role} ·{" "}
            {PROFILE.location}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <button
            type="button"
            onClick={onOpenResume}
            className="min-h-[36px] font-medium hover:text-[#0F1419] dark:hover:text-white transition-colors cursor-pointer"
          >
            Resume
          </button>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <button
            type="button"
            onClick={() => onToggleTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex min-h-[36px] items-center gap-1.5 font-medium hover:text-[#0F1419] dark:hover:text-white transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>
          <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <a
            href="#overview"
            className="inline-flex min-h-[36px] items-center gap-1 font-medium hover:text-[#0F1419] dark:hover:text-white transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
