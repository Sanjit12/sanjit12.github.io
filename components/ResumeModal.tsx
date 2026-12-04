"use client";

import { useEffect } from "react";
import { ArrowUpRight, Download, Printer, X } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  IMPACT_METRICS,
  KEY_ACHIEVEMENTS,
  PROFILE,
  TECH_DOMAINS,
} from "@/lib/portfolio-data";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#11141D]/95 px-6 py-4 backdrop-blur-xs">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-base font-bold text-[#0F1419] dark:text-white"
            >
              Executive Resume Summary
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {PROFILE.name} · {PROFILE.role} · {PROFILE.currentCompany}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.resumePdfUrl}
              download={PROFILE.resumePdfFilename}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] dark:bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E40AF] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-[#0F1419] dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={PROFILE.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 px-3.5 py-2 text-xs font-medium text-[#0F1419] dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors whitespace-nowrap"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume summary"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Resume Document Body */}
        <div className="space-y-8 p-6 sm:p-8">
          <div className="border-b border-zinc-200 dark:border-zinc-800 pb-6">
            <h4 className="font-display text-2xl font-bold text-[#0F1419] dark:text-white">
              {PROFILE.name}
            </h4>
            <p className="mt-1 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              {PROFILE.tagline}
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              {PROFILE.phone} · {PROFILE.email} · {PROFILE.location}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {PROFILE.lead}
            </p>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {IMPACT_METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#0D1017] p-3.5"
              >
                <p className="font-display text-lg font-bold text-[#0F1419] dark:text-white tabular-nums">
                  {m.value}{" "}
                  <span className="font-mono text-xs font-normal text-[#1D4ED8] dark:text-[#60A5FA]">
                    {m.unit}
                  </span>
                </p>
                <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div>
            <h5 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Professional Experience
            </h5>
            <div className="mt-4 space-y-6">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-bold text-[#0F1419] dark:text-white">
                      {exp.company} — {exp.role}
                    </p>
                    <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-300">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Key Achievements */}
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <h5 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Achievements
            </h5>
            <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {KEY_ACHIEVEMENTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Skills */}
          <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <h5 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Core Tech Stack
            </h5>
            <div className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {TECH_DOMAINS.map((domain) => (
                <p key={domain.id}>
                  <span className="font-semibold text-[#0F1419] dark:text-white">
                    {domain.title}:
                  </span>{" "}
                  {domain.skills.join(" · ")}
                </p>
              ))}
            </div>
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 gap-6 border-t border-zinc-200 dark:border-zinc-800 pt-6 sm:grid-cols-2">
            <div>
              <h5 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Education
              </h5>
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="mt-2.5">
                  <p className="text-sm font-semibold text-[#0F1419] dark:text-white">
                    {edu.degree}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">
                    {edu.institution} ({edu.period})
                  </p>
                </div>
              ))}
            </div>
            <div>
              <h5 className="font-mono text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Certifications
              </h5>
              <ul className="mt-2.5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.id}>
                    {c.title}
                    {c.year ? ` (${c.year})` : ""}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
