import Image from "next/image";
import { Award } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  KEY_ACHIEVEMENTS,
} from "@/lib/portfolio-data";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-zinc-200 dark:border-zinc-800 bg-[#FAFAFA] dark:bg-[#090B10] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            03. Career Ledger
          </p>
          <h2
            style={{ textWrap: "balance" }}
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F1419] dark:text-white sm:text-4xl"
          >
            Experience, key achievements, and professional credentials.
          </h2>
        </div>

        {/* Work Experience Ledger */}
        <div className="mt-12 divide-y divide-zinc-200 dark:divide-zinc-800 border-t border-b border-zinc-200 dark:border-zinc-800">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Column: Timeframe & Logo */}
              <div className="lg:col-span-4 flex items-start gap-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white p-1.5">
                  <Image
                    src={exp.logo}
                    alt={`${exp.company} logo`}
                    fill
                    sizes="48px"
                    referrerPolicy="no-referrer"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] tabular-nums">
                    {exp.period}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0F1419] dark:text-white">
                    {exp.company}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {exp.location}
                  </p>
                </div>
              </div>

              {/* Right Column: Role Details */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-xl font-bold text-[#0F1419] dark:text-white">
                  {exp.role}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {exp.stack.join(" · ")}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Verified Career Achievements Band */}
        <div className="mt-14 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] p-7 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Measured Impact
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#0F1419] dark:text-white">
                Key Career Achievements
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Production outcomes across performance optimization, workflow
                automation, international delivery, and technical team leadership.
              </p>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {KEY_ACHIEVEMENTS.map((achievement, idx) => (
                <li
                  key={achievement}
                  className="border-t border-zinc-200 dark:border-zinc-800 pt-4"
                >
                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500 tabular-nums">
                    0{idx + 1}
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                    {achievement}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Education Column */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-[#0F1419] dark:text-white">
              Education
            </h3>
            <div className="mt-5 space-y-6">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white">
                      <Image
                        src={edu.logo}
                        alt={`${edu.shortName} emblem`}
                        fill
                        sizes="48px"
                        referrerPolicy="no-referrer"
                        className="object-contain p-1"
                      />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {edu.period}
                      </p>
                      <h4 className="mt-1 font-display text-base font-bold text-[#0F1419] dark:text-white">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {edu.summary}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {edu.highlights.map((item) => (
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
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#0F1419] dark:text-white">
              Certifications &amp; Leadership Training
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#11141D] p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      {cert.logo ? (
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white">
                          <Image
                            src={cert.logo}
                            alt={`${cert.title} logo`}
                            fill
                            sizes="40px"
                            referrerPolicy="no-referrer"
                            className="object-contain p-1"
                          />
                        </div>
                      ) : (
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-700 bg-[#FAFAFA] dark:bg-[#0D1017] text-[#1D4ED8] dark:text-[#60A5FA]">
                          <Award className="h-5 w-5" aria-hidden="true" />
                        </div>
                      )}
                      {cert.year && (
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                          {cert.year}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {cert.issuer}
                    </p>
                    <h4 className="mt-1 font-display text-sm font-bold text-[#0F1419] dark:text-white text-balance">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {cert.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
