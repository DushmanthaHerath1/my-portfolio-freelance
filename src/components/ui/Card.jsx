import { cn } from "../../utils/cn";

const VARIANTS = {
  elevated: "",
  interactive:
    "transition-colors duration-surface-enter ease-surface-enter hover:border-light-primary",
};

const PADDINGS = {
  none: "",
  sm: "p-gutter-sm",
  md: "p-gutter-md",
  lg: "p-gutter-lg",
};

export function Card({
  as = "article",
  variant = "elevated",
  padding = "lg",
  className,
  children,
  ...props
}) {
  const Component = as || "article";
  const variantClass = VARIANTS[variant] ?? VARIANTS.elevated;
  const paddingClass = PADDINGS[padding] ?? PADDINGS.lg;

  return (
    <Component
      className={cn(
        "rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-md",
        variantClass,
        paddingClass,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
