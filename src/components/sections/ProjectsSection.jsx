import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECT_FILTERS, PROJECTS } from "../../data/projects";
import { MOTION } from "../../utils/motion";
import {
  Badge,
  Button,
  Container,
  ProjectCard,
  Reveal,
  SectionHeader,
} from "../ui";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.filters.includes(activeFilter));

  const firstProjectSlug = PROJECTS[0]?.slug;

  return (
    <section
      id="projects"
      className="py-section-sm md:py-section-lg bg-linear-to-b from-light-surface-container-low via-light-surface-variant/40 to-light-surface-container-low border-y border-light-outline-variant"
    >
      <Container className="flex flex-col gap-gutter-xl">
        <Reveal>
          <SectionHeader
            eyebrow="Selected Projects"
            title="Featured builds & case studies."
            action={PROJECT_FILTERS.map((filter) => (
              <Badge
                key={filter.id}
                variant="filter"
                active={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </Badge>
            ))}
          />
        </Reveal>

        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: MOTION.staggerItemDistance }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{
                    duration: MOTION.filterDuration,
                    delay: index * MOTION.filterStagger,
                    ease: MOTION.ease,
                  }}
                  className="h-full"
                >
                  <ProjectCard
                    title={project.title}
                    category={project.category}
                    stack={project.stack}
                    description={project.summary}
                    image={project.coverImage}
                    imageAlt={project.coverAlt}
                    githubUrl={project.githubUrl}
                    caseStudyTo={`/projects/${project.slug}`}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Reveal>

        {firstProjectSlug && (
          <Reveal className="flex justify-start md:justify-end">
            <Button
              variant="outline"
              size="sm"
              to={`/projects/${firstProjectSlug}`}
              rightIcon={ArrowRight}
            >
              Explore all case studies
            </Button>
          </Reveal>
        )}
      </Container>
    </section>
  );
}
