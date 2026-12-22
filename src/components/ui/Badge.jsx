import { cn } from "../../utils/cn";

const VARIANTS = {
  tonal:
    "px-gutter-md py-gutter-xs bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm",
  code: "px-gutter-md py-gutter-xs bg-light-surface-container text-light-on-surface font-code text-code-md",
  outlined:
    "px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-md",
  techIcon:
    "px-gutter-lg py-gutter-sm bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-code text-code-md shadow-sm",
  glassOnDark:
    "px-gutter-md py-gutter-xs bg-light-surface-container-lowest/15 text-light-on-primary border border-light-on-primary-container/40 font-code text-code-md",
  statusOnDark:
    "px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary-container font-label text-label-md",
};

export function Badge({
  variant = "tonal",
  icon: Icon,
  active = false,
  onClick,
  className,
  children,
  ...props
}) {
  if (!Icon && !children) return null;

  const isFilter = variant === "filter";
  const isInteractive = isFilter || typeof onClick === "function";

  const filterClasses = active
    ? "px-gutter-md py-gutter-xs bg-light-primary text-light-on-primary border border-light-primary font-label text-label-md"
    : "px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary font-label text-label-md";

  const variantClasses = isFilter
    ? filterClasses
    : (VARIANTS[variant] ?? VARIANTS.tonal);

  const classes = cn(
    "inline-flex items-center gap-gutter-sm rounded-full shrink-0",
    isInteractive &&
      "cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary",
    variantClasses,
    className,
  );

  const iconClass = cn(
    "w-4 h-4 shrink-0",
    variant === "techIcon" && "text-light-primary",
  );

  const content = (
    <>
      {Icon && (
        <Icon className={iconClass} strokeWidth={1.75} aria-hidden="true" />
      )}
      {children && <span>{children}</span>}
    </>
  );

  if (isInteractive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={isFilter ? Boolean(active) : undefined}
        className={classes}
        {...props}
      >
        {content}
      </button>
    );
  }

  return (
    <span className={classes} {...props}>
      {content}
    </span>
  );
}
