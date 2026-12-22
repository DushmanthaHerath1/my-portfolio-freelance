import { SITE } from "../data/site";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code, Eye } from "lucide-react";
import { getProjectBySlug, getRelatedProjects } from "../data/projects";
import {
  Badge,
  Button,
  Container,
  FeatureCard,
  RelatedProjectCard,
  Reveal,
  ScreenshotThumbButton,
  SectionHeader,
  StaggerGroup,
  StaggerItem,
} from "../components/ui";
import { cn } from "../utils/cn";
import { MOTION } from "../utils/motion";

function padTwo(num) {
  return String(num).padStart(2, "0");
}

function CaseStudyContent({ project }) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [failedSrc, setFailedSrc] = useState(null);
  const [failedCoverSrc, setFailedCoverSrc] = useState(null);

  const screenshots = project.screenshots ?? [];
  const activeShot = screenshots[activeShotIndex] ?? screenshots[0] ?? null;
  const showMainImage =
    Boolean(activeShot?.src) && failedSrc !== activeShot.src;
  const showCover =
    Boolean(project.coverImage) && failedCoverSrc !== project.coverImage;
  const relatedProjects = getRelatedProjects(project);

  return (
    <>
      {/* 1. Editorial Emerald Banner with Faded Cover Backdrop */}
      <section className="relative overflow-hidden bg-linear-to-br from-light-primary via-light-primary-container to-light-primary text-light-on-primary py-section-sm md:py-section-lg">
        {showCover && (
          <img
            src={project.coverImage}
            alt=""
            aria-hidden="true"
            loading="eager"
            fetchPriority="high"
            onError={() => setFailedCoverSrc(project.coverImage)}
            className="absolute inset-0 w-full h-full object-cover object-right opacity-85 pointer-events-none select-none"
          />
        )}

        {/* Directional emerald scrims so left-aligned typography stays crisp */}
        <div
          className="absolute inset-0 bg-linear-to-r from-light-primary via-light-primary/90 to-light-primary/50 pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-linear-to-t from-light-primary/85 via-transparent to-light-primary/35 pointer-events-none"
          aria-hidden="true"
        />

        <Container className="relative z-10 flex flex-col gap-gutter-lg">
          <motion.div
            initial={{ opacity: 0, y: MOTION.heroDistance }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.heroDuration, ease: MOTION.ease }}
            className="flex flex-col gap-gutter-lg"
          >
            <Button
              variant="backPill"
              size="xs"
              to="/#projects"
              leftIcon={ArrowLeft}
              className="self-start"
            >
              Back to Projects
            </Button>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-xl">
              <div className="flex flex-col gap-gutter-md max-w-3xl">
                {project.stack?.length > 0 && (
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    {project.stack.map((tag) => (
                      <Badge key={tag} variant="glassOnDark">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                )}

                <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                  {project.title}
                </h1>

                <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                  {project.description}
                </p>
              </div>

              {project.githubUrl && (
                <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
                  <Button
                    variant="onDark"
                    size="md"
                    href={project.githubUrl}
                    leftIcon={Code}
                    rightIcon={ArrowUpRight}
                    className="shadow-md"
                  >
                    View on GitHub
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 2. Interactive Screenshots Showcase */}
      {screenshots.length > 0 && activeShot && (
        <section className="py-section-sm md:py-section-lg bg-linear-to-b from-light-surface-container-low via-light-surface to-light-surface border-b border-light-outline-variant">
          <Container className="flex flex-col gap-gutter-lg">
            <Reveal>
              <SectionHeader
                eyebrow="Interactive Showcase"
                title="System screens & architecture"
                action={
                  <span className="font-code text-code-md text-light-on-surface-variant tabular-nums">
                    {padTwo(activeShotIndex + 1)} / {padTwo(screenshots.length)}
                  </span>
                }
              />
            </Reveal>

            {/* Main Preview Frame */}
            <Reveal delay={0.1}>
              <figure className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-lg">
                <div className="aspect-video w-full bg-light-surface-container overflow-hidden border-b border-light-outline-variant flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {showMainImage && (
                      <motion.img
                        key={activeShot.src}
                        src={activeShot.src}
                        alt={activeShot.title}
                        loading="eager"
                        decoding="async"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: MOTION.screenshotCrossfade,
                          ease: MOTION.ease,
                        }}
                        onError={() => setFailedSrc(activeShot.src)}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </AnimatePresence>
                </div>

                <figcaption className="p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md bg-light-surface-container-lowest">
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-lg text-light-on-surface">
                      {activeShot.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {activeShot.caption}
                    </p>
                  </div>

                  <Badge
                    variant="tonal"
                    icon={Eye}
                    className="self-start sm:self-center"
                  >
                    Active View
                  </Badge>
                </figcaption>
              </figure>
            </Reveal>

            {/* Clickable Thumbnail Strip */}
            <StaggerGroup
              className={cn(
                "grid grid-cols-1 gap-gutter-md",
                screenshots.length >= 4
                  ? "sm:grid-cols-2 lg:grid-cols-4"
                  : "sm:grid-cols-3",
              )}
            >
              {screenshots.map((shot, idx) => (
                <StaggerItem key={shot.shortTitle} className="h-full">
                  <ScreenshotThumbButton
                    index={idx + 1}
                    title={shot.shortTitle}
                    image={shot.src}
                    imageAlt={`Thumbnail: ${shot.shortTitle}`}
                    active={idx === activeShotIndex}
                    onClick={() => setActiveShotIndex(idx)}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>
      )}

      {/* 3. Technologies & Tools + 4. Key Features */}
      <section className="py-section-sm md:py-section-lg bg-linear-to-tr from-light-surface via-light-surface-container-lowest to-light-secondary-container/25">
        <Container className="flex flex-col gap-section-sm">
          {project.technologies?.length > 0 && (
            <div className="flex flex-col gap-gutter-lg">
              <Reveal>
                <SectionHeader eyebrow="Stack" title="Technologies & tools" />
              </Reveal>

              <StaggerGroup className="flex flex-wrap items-center justify-center gap-gutter-md">
                {project.technologies.map((tech) => (
                  <StaggerItem key={tech.label}>
                    <Badge variant="techIcon" icon={tech.icon}>
                      {tech.label}
                    </Badge>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}

          {project.features?.length > 0 && (
            <div className="flex flex-col gap-gutter-lg">
              <Reveal>
                <SectionHeader
                  eyebrow="Technical Capabilities"
                  title="Key features"
                />
              </Reveal>

              <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
                {project.features.map((feat) => (
                  <StaggerItem key={feat.title} className="h-full">
                    <FeatureCard
                      icon={feat.icon}
                      title={feat.title}
                      description={feat.description}
                    />
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          )}
        </Container>
      </section>

      {/* 5. More / Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-section-sm md:py-section-lg bg-linear-to-b from-light-surface-container-low via-light-surface-variant/35 to-light-surface border-t border-light-outline-variant">
          <Container className="flex flex-col gap-gutter-xl">
            <Reveal>
              <SectionHeader
                eyebrow="Continue Exploring"
                title="More projects"
                action={
                  <Button
                    variant="link"
                    size="md"
                    to="/#projects"
                    rightIcon={ArrowRight}
                  >
                    All projects
                  </Button>
                }
              />
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {relatedProjects.map((rel) => (
                <StaggerItem key={rel.slug} className="h-full">
                  <RelatedProjectCard
                    title={rel.title}
                    subtitle={rel.subtitle}
                    image={rel.coverImage}
                    imageAlt={`${rel.title} preview`}
                    to={`/projects/${rel.slug}`}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </Container>
        </section>
      )}
    </>
  );
}

export function CaseStudyPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const projectJsonLd = useMemo(() => {
    if (!project) return null;
    return {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: project.title,
      description: project.description,
      applicationCategory: project.category,
      operatingSystem: "Web",
      url: `${SITE.url}/projects/${project.slug}`,
      image: `${SITE.url}${project.coverImage}`,
      codeRepository: project.githubUrl,
      author: {
        "@id": `${SITE.url}/#person`,
      },
      keywords: project.stack?.join(", "),
    };
  }, [project]);

  useDocumentMeta(
    project
      ? {
          title: `${project.title} — Case Study`,
          description: project.description,
          path: `/projects/${project.slug}`,
          image: project.coverImage,
          jsonLd: projectJsonLd,
        }
      : {
          title: "Case Study Not Found",
          description: "The requested project case study could not be found.",
          path: `/projects/${slug || ""}`,
          noIndex: true,
        },
  );
  if (!project) {
    return (
      <section className="py-section-lg">
        <Container className="flex flex-col items-start gap-gutter-md">
          <SectionHeader
            eyebrow="404 · Not Found"
            title="Case study not found."
            description="The project you're looking for doesn't exist or may have moved."
          />
          <Button
            variant="primary"
            size="sm"
            to="/#projects"
            leftIcon={ArrowLeft}
          >
            Back to Projects
          </Button>
        </Container>
      </section>
    );
  }

  return <CaseStudyContent key={project.slug} project={project} />;
}
