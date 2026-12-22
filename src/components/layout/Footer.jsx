import { SITE } from "../../data/site";
import { Container, Reveal } from "../ui";

export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface py-gutter-xl">
      <Container>
        <Reveal
          y={12}
          className="flex flex-col sm:flex-row items-center justify-between gap-gutter-md"
        >
        <div className="flex items-center gap-gutter-sm">
          <img
            src={SITE.logoFooter}
            alt={`${SITE.name} logo`}
            loading="lazy"
            decoding="async"
            className="w-6 h-6 shrink-0 object-contain"
          />
          <p className="font-body text-body-md text-light-on-surface-variant">
            {SITE.name}
          </p>
        </div>

        <div className="flex items-center gap-gutter-lg">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
          >
            GitHub
          </a>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change"
          >
            LinkedIn
          </a>
          <a
            href={SITE.phoneHref}
            className="font-code text-code-md text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change tabular-nums"
          >
            {SITE.phone}
          </a>
        </div>
        </Reveal>
      </Container>
    </footer>
  );
}
