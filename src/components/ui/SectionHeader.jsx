import { cn } from "../../utils/cn";

const TONES = {
  light: {
    eyebrow: "text-light-primary",
    title: "text-light-on-surface",
    description: "text-light-on-surface-variant",
  },
  dark: {
    eyebrow: "text-light-on-primary-container",
    title: "text-light-on-primary",
    description: "text-light-on-primary-container",
  },
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  tone = "light",
  headingAs = "h2",
  className,
  ...props
}) {
  if (!eyebrow && !title && !description && !action) return null;

  const Heading = headingAs || "h2";
  const palette = TONES[tone] ?? TONES.light;

  return (
    <div
      className={cn(
        "flex flex-col gap-gutter-md",
        action && "sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-gutter-xs">
        {eyebrow && (
          <span className={cn("font-label text-label-md", palette.eyebrow)}>
            {eyebrow}
          </span>
        )}

        {title && (
          <Heading
            className={cn(
              "font-headline text-headline-lg-mobile md:text-headline-lg text-balance",
              palette.title,
            )}
          >
            {title}
          </Heading>
        )}

        {description && (
          <p
            className={cn(
              "font-body text-body-md text-pretty max-w-prose pt-gutter-xs",
              palette.description,
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
          {action}
        </div>
      )}
    </div>
  );
}
