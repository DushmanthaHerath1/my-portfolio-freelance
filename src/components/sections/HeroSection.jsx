import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, FileText, Layers } from "lucide-react";
import { HERO_DATA } from "../../data/profile";
import { SITE } from "../../data/site";
import { MOTION } from "../../utils/motion";
import { Badge, Button, Container } from "../ui";

export function HeroSection() {
  const [failedSrc, setFailedSrc] = useState(null);
  const showBackdrop =
    Boolean(HERO_DATA.backdropImage) && failedSrc !== HERO_DATA.backdropImage;

  return (
    <section className="group relative overflow-hidden bg-linear-to-br from-light-primary via-light-primary-container to-light-primary text-light-on-primary py-section-sm md:py-section-lg md:min-h-136 lg:min-h-152 flex items-center">
      {/* Tablet & Desktop Full-Bleed Emerald Backdrop */}
      {showBackdrop && (
        <img
          src={HERO_DATA.backdropImage}
          alt={HERO_DATA.backdropAlt}
          loading="eager"
          fetchPriority="high"
          onError={() => setFailedSrc(HERO_DATA.backdropImage)}
          className="hidden md:block absolute inset-0 w-full h-full object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-700 ease-surface-enter will-change-transform pointer-events-none select-none"
        />
      )}

      <div
        className="hidden md:block lg:hidden absolute inset-0 bg-linear-to-r from-light-primary/80 via-light-primary/40 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <motion.div
            initial={{ opacity: 0, y: MOTION.heroDistance }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION.heroDuration, ease: MOTION.ease }}
            className="lg:col-span-7 flex flex-col gap-gutter-lg"
          >
            <Badge
              variant="statusOnDark"
              icon={Briefcase}
              className="self-start"
            >
              {HERO_DATA.statusBadge}
            </Badge>

            <div className="flex flex-col gap-gutter-sm">
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
                {HERO_DATA.heading}
              </h1>
              <p className="font-headline text-headline-md text-light-on-primary-container text-balance">
                {HERO_DATA.subheading}
              </p>
            </div>

            <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
              {HERO_DATA.summary}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-sm">
              <Button
                variant="onDark"
                size="md"
                to="/#projects"
                leftIcon={Layers}
              >
                View Projects
              </Button>

              <Button
                variant="outlineOnDark"
                size="md"
                href={SITE.cvPath}
                download
                leftIcon={FileText}
              >
                Download CV
              </Button>

              <Button
                variant="ghostOnDark"
                size="md"
                href={SITE.github}
                rightIcon={ArrowUpRight}
              >
                GitHub
              </Button>

              <Button
                variant="ghostOnDark"
                size="md"
                href={SITE.linkedin}
                rightIcon={ArrowUpRight}
              >
                LinkedIn
              </Button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
