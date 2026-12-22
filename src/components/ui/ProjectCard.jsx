import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "../../utils/cn";
import { Card } from "./Card";
import { Badge } from "./Badge";
import { Button } from "./Button";

export function ProjectCard({
  title,
  category,
  stack,
  description,
  image,
  imageAlt,
  githubUrl,
  caseStudyTo,
  className,
  ...props
}) {
  if (!title) return null;

  const stackText = Array.isArray(stack)
    ? stack.filter(Boolean).join(" · ")
    : stack;

  const hasFooter = Boolean(githubUrl || caseStudyTo);

  return (
    <Card
      variant="interactive"
      padding="none"
      className={cn("h-full flex flex-col overflow-hidden", className)}
      {...props}
    >
      <div className="w-full aspect-video bg-light-surface-container border-b border-light-outline-variant overflow-hidden">
        {image && (
          <img
            src={image}
            alt={imageAlt || `${title} preview`}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between gap-gutter-lg p-gutter-lg">
        <div className="flex flex-col gap-gutter-md">
          <header className="flex flex-col gap-gutter-xs">
            <div className="flex items-start justify-between gap-gutter-sm">
              <h3 className="font-title text-title-lg text-light-on-surface">
                {title}
              </h3>
              {category && <Badge variant="tonal">{category}</Badge>}
            </div>

            {stackText && (
              <p className="font-code text-code-md text-light-primary">
                {stackText}
              </p>
            )}
          </header>

          {description && (
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {description}
            </p>
          )}
        </div>

        {hasFooter && (
          <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            {githubUrl ? (
              <Button
                variant="linkMuted"
                size="sm"
                href={githubUrl}
                rightIcon={ArrowUpRight}
              >
                GitHub repo
              </Button>
            ) : (
              <span />
            )}

            {caseStudyTo && (
              <Button
                variant="link"
                size="md"
                to={caseStudyTo}
                rightIcon={ArrowRight}
              >
                Case Study
              </Button>
            )}
          </footer>
        )}
      </div>
    </Card>
  );
}
