import { cn } from "../../utils/cn";

const CONTAINER_SIZES = {
  narrow: "max-w-4xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function Container({
  as = "div",
  size = "default",
  className,
  children,
  ...props
}) {
  const Component = as || "div";
  const maxWidthClass = CONTAINER_SIZES[size] ?? CONTAINER_SIZES.default;

  return (
    <Component
      className={cn(
        "w-full mx-auto px-page-margin sm:px-gutter-xl lg:px-section-sm",
        maxWidthClass,
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
