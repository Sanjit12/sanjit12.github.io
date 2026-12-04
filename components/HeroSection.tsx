"use client";

import Image from "next/image";
import { ArrowRight, Moon, Sun, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { IMPACT_METRICS, PROFILE } from "@/lib/portfolio-data";

interface HeroSectionProps {
  theme: "light" | "dark";
  onToggleTheme: (next: "light" | "dark") => void;
}

export default function HeroSection({ theme, onToggleTheme }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="mx-auto max-w-[1200px] px-6 pt-12 pb-16 lg:px-8 lg:pt-16 lg:pb-24"
    >
      {/* Split-Screen Editorial Hero */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
        {/* Left Column: Typographic Hierarchy & Primary Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-between lg:col-span-7"
        >
          <div>
            <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <span className="font-medium text-[#0F1419] dark:text-zinc-200">
                {PROFILE.role}
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <span>{PROFILE.currentCompany}</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.location}</span>
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.35rem, 4.3vw, 3.75rem)",
                textWrap: "balance",
              }}
              className="mt-5 font-display font-bold leading-[1.06] tracking-[-0.03em] text-[#0F1419] dark:text-[#F3F4F6] dark:tracking-[-0.02em]"
            >
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-[60ch] text-base leading-[1.7] text-zinc-600 dark:text-zinc-300 sm:text-[17px]">
              {PROFILE.lead}
            </p>
          </div>

          <div className="mt-9 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E40AF] dark:hover:bg-[#2563EB] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>View Selected Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdfUrl}
                download={PROFILE.resumePdfFilename}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#11141D] px-6 py-3 text-sm font-medium text-[#0F1419] dark:text-zinc-100 hover:border-zinc-400 dark:hover:border-zinc-500 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span>Download CV (PDF)</span>
              </a>
            </div>

            {/* Quiet Utility Row: Direct Profile Links + Theme Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-5">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <a
                  href={PROFILE.socials[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.socials[1].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs sm:text-sm hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </div>

              <div
                role="group"
                aria-label="Color theme"
                className="inline-flex items-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#11141D] p-1"
              >
                <button
                  type="button"
                  onClick={() => onToggleTheme("light")}
                  aria-pressed={theme === "light"}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    theme === "light"
                      ? "bg-white text-[#0F1419] shadow-xs"
                      : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleTheme("dark")}
                  aria-pressed={theme === "dark"}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    theme === "dark"
                      ? "bg-[#1D2333] text-white shadow-xs"
                      : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }`}
                >
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Dark</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Matching-Height Architectural Visual */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[430px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-[#11141D]">
            <Image
              src="/images/hero-architecture-studio.jpg"
              alt="Minimalist architectural engineering workspace bathed in natural window light"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent p-6">
              <p className="font-mono text-xs tracking-wide text-zinc-200">
                Core Discipline
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                .NET · Angular · SQL Server · Syncfusion &amp; Technical Leadership
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Full-Width 4-Column Impact Metrics Strip (Below Hero Split) */}
      <div className="mt-14 border-y border-zinc-200 dark:border-zinc-800 py-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold tracking-tight text-[#0F1419] dark:text-white tabular-nums">
                  {metric.value}
                </span>
                <span className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                  {metric.unit}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0F1419] dark:text-zinc-100">
                {metric.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
