"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  ENGINEERING_PILLARS,
  PROFILE,
  TECH_DOMAINS,
} from "@/lib/portfolio-data";

export default function ArchitectureSection() {
  const [activePillarId, setActivePillarId] = useState(
    ENGINEERING_PILLARS[0].id
  );
  const activePillar =
    ENGINEERING_PILLARS.find((p) => p.id === activePillarId) ??
    ENGINEERING_PILLARS[0];

  return (
    <section
      id="architecture"
      className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0D1017] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            01. Capabilities &amp; Technical Stack
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F1419] dark:text-white sm:text-4xl"
          >
            Full-stack depth across backend architecture, reactive UIs, and data
            performance.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
            {PROFILE.careerDirection}
          </p>
        </div>

        {/* 4-Domain Architectural Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-zinc-200 dark:border-zinc-800 pt-10 md:grid-cols-2 lg:grid-cols-4">
          {TECH_DOMAINS.map((domain) => (
            <div key={domain.id} className="flex flex-col">
              <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                {domain.index}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold text-[#0F1419] dark:text-white">
                {domain.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {domain.description}
              </p>
              <div className="mt-4 border-t border-zinc-100 dark:border-zinc-800/80 pt-4 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                {domain.skills.map((skill, idx) => (
                  <span key={skill}>
                    <span className="font-medium">{skill}</span>
                    {idx < domain.skills.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2 text-zinc-300 dark:text-zinc-700"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Engineering Mindset Panel */}
        <div className="mt-20 border-t border-zinc-200 dark:border-zinc-800 pt-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                02. Engineering Approach
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1419] dark:text-white">
                From problem definition to lasting business value.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Good software engineering is more than shipping features quickly.
                Select a stage to inspect how I approach architecture,
                performance, and team execution.
              </p>

              {/* Interactive Segmented Pillar Selector */}
              <div
                role="tablist"
                aria-label="Engineering principles"
                className="mt-6 flex flex-col gap-1.5"
              >
                {ENGINEERING_PILLARS.map((pillar) => {
                  const isActive = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-4 py-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
                        isActive
                          ? "bg-[#1D4ED8] dark:bg-[#3B82F6] text-white"
                          : "bg-zinc-100/70 dark:bg-[#141824] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-[#1C2233]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs tabular-nums ${
                            isActive
                              ? "text-blue-100"
                              : "text-zinc-400 dark:text-zinc-500"
                          }`}
                        >
                          {pillar.index}
                        </span>
                        <span className="text-sm font-semibold">
                          {pillar.title}
                        </span>
                      </span>
                      <span
                        className={`text-xs hidden sm:inline ${
                          isActive
                            ? "text-blue-100"
                            : "text-zinc-500 dark:text-zinc-400"
                        }`}
                      >
                        {pillar.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Pillar Detail Surface */}
            <div className="lg:col-span-7 flex items-stretch">
              <motion.div
                key={activePillar.id}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex w-full flex-col justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#11141D] p-7 sm:p-9"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    <span>Stage {activePillar.index}</span>
                    <span aria-hidden="true">/</span>
                    <span>{activePillar.subtitle}</span>
                  </div>
                  <h4 className="mt-3 font-display text-2xl font-bold text-[#0F1419] dark:text-white">
                    {activePillar.title}
                  </h4>
                  <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {activePillar.description}
                  </p>

                  <div className="mt-7 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                    <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Applied in Production
                    </p>
                    <ul className="mt-4 space-y-3">
                      {activePillar.practices.map((practice) => (
                        <li
                          key={practice}
                          className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8] dark:bg-[#3B82F6]"
                          />
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Flow Summary Footer */}
                <div className="mt-8 border-t border-zinc-200 dark:border-zinc-800 pt-4 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  Problem → Architecture → Performance · Reliability ·
                  Maintainability → Business Value
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
