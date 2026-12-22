import { useState } from "react";
import { ABOUT_DATA } from "../../data/profile";
import { MOTION } from "../../utils/motion";
import { Container, Reveal, SectionHeader } from "../ui";

export function AboutSection() {
  const [failedSrc, setFailedSrc] = useState(null);
  const showPortrait =
    Boolean(ABOUT_DATA.portraitImage) && failedSrc !== ABOUT_DATA.portraitImage;

  return (
    <section
      id="about"
      className="py-section-sm md:py-section-lg bg-linear-to-br from-light-surface via-light-surface-container-lowest to-light-secondary-container/35"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          {/* Left Column: Portrait */}
          <Reveal className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="group w-full max-w-md aspect-square rounded-lg bg-light-surface-container border border-light-outline-variant overflow-hidden">
              {showPortrait && (
                <img
                  src={ABOUT_DATA.portraitImage}
                  alt={ABOUT_DATA.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  onError={() => setFailedSrc(ABOUT_DATA.portraitImage)}
                  className="w-full h-full object-cover object-top scale-105 group-hover:scale-100 transition-transform duration-700 ease-surface-enter will-change-transform"
                />
              )}
            </div>
          </Reveal>

          {/* Right Column: Narrative */}
          <Reveal
            delay={MOTION.aboutTextDelay}
            className="lg:col-span-7 flex flex-col gap-gutter-lg"
          >
            <SectionHeader
              eyebrow={ABOUT_DATA.eyebrow}
              title={ABOUT_DATA.title}
            />

            <div className="flex flex-col gap-gutter-md max-w-prose">
              {ABOUT_DATA.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
