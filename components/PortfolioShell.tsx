"use client";

import { useEffect, useState } from "react";
import type { PortfolioProject } from "@/lib/portfolio-data";
import Header from "./Header";
import HeroSection from "./HeroSection";
import ArchitectureSection from "./ArchitectureSection";
import ExperienceSection from "./ExperienceSection";
import ProjectsSection from "./ProjectsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ProjectModal from "./ProjectModal";
import ResumeModal from "./ResumeModal";

const THEME_STORAGE_KEY = "sanjit-portfolio-theme";

export default function PortfolioShell() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") {
        setTheme(saved);
        document.documentElement.classList.toggle("dark", saved === "dark");
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }, []);

  const handleToggleTheme = (nextTheme: "light" | "dark") => {
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <div className="min-h-screen flex flex-col overflow-x-clip">
      <Header onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        <HeroSection theme={theme} onToggleTheme={handleToggleTheme} />
        <ArchitectureSection />
        <ExperienceSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ContactSection />
      </main>

      <Footer
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
