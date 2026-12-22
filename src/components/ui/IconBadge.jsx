import { cn } from "../../utils/cn";

export function IconBadge({
  icon: Icon,
  children,
  className,
  "aria-label": ariaLabel,
  ...props
}) {
  if (!Icon && !children) return null;

  return (
    <span
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : "true"}
      className={cn(
        "w-10 h-10 shrink-0 rounded-full bg-light-secondary-container text-light-on-secondary-container inline-flex items-center justify-center",
        className,
      )}
      {...props}
    >
      {Icon ? (
        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        children
      )}
    </span>
  );
}
