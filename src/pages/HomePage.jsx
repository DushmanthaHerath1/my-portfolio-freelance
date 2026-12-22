import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { HeroSection } from "../components/sections/HeroSection";
import { AboutSection } from "../components/sections/AboutSection";
import { ProjectsSection } from "../components/sections/ProjectsSection";
import { SkillsSection } from "../components/sections/SkillsSection";
import { EducationSection } from "../components/sections/EducationSection";
import { ContactSection } from "../components/sections/ContactSection";

export function HomePage() {
  useDocumentMeta({
    description:
      "Portfolio of Dushmantha Herath, a Software Engineering undergraduate in Colombo, Sri Lanka building full-stack web apps and deterministic AI systems with React 19, FastAPI, LangGraph, and PostgreSQL.",
    path: "/",
  });

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
}
