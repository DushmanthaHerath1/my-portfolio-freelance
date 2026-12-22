import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

const BASE_CLASSES =
  "inline-flex items-center justify-center font-label whitespace-nowrap cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const VARIANTS = {
  primary:
    "rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline-light-primary shadow-sm",
  onDark:
    "rounded-full bg-light-surface-container-lowest text-light-primary hover:bg-light-secondary-container hover:text-light-on-secondary-container focus-visible:outline-light-on-primary shadow-sm",
  outlineOnDark:
    "rounded-full bg-light-primary text-light-on-primary border border-light-on-primary-container hover:bg-light-surface-container-lowest hover:text-light-primary focus-visible:outline-light-on-primary shadow-sm",
  outline:
    "rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:border-light-primary focus-visible:outline-light-primary shadow-sm",
  ghostOnDark:
    "rounded-full text-light-on-primary hover:bg-light-primary focus-visible:outline-light-on-primary",
  backPill:
    "rounded-full bg-light-primary text-light-on-primary-container hover:text-light-on-primary focus-visible:outline-light-on-primary shadow-sm",
  link: "rounded-sm text-light-primary hover:underline focus-visible:outline-light-primary",
  linkMuted:
    "rounded-sm text-light-on-surface-variant hover:text-light-primary focus-visible:outline-light-primary",
};

const PILL_SIZES = {
  xs: "px-gutter-md py-gutter-xs text-label-md gap-gutter-xs",
  sm: "px-gutter-lg py-gutter-sm text-label-lg gap-gutter-sm",
  md: "px-gutter-lg py-gutter-md text-label-lg gap-gutter-sm",
};

const LINK_SIZES = {
  xs: "text-label-md gap-gutter-xs",
  sm: "text-label-md gap-gutter-xs",
  md: "text-label-lg gap-gutter-xs",
};

const LINK_VARIANTS = new Set(["link", "linkMuted"]);

function isExternalUrl(href) {
  return typeof href === "string" && /^https?:\/\//i.test(href);
}

export function Button({
  variant = "primary",
  size = "sm",
  to,
  href,
  type = "button",
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  disabled = false,
  className,
  children,
  ...props
}) {
  const safeVariant = VARIANTS[variant] ? variant : "primary";
  const isLinkVariant = LINK_VARIANTS.has(safeVariant);
  const sizeMap = isLinkVariant ? LINK_SIZES : PILL_SIZES;
  const sizeClass = sizeMap[size] ?? sizeMap.sm;

  const classes = cn(
    BASE_CLASSES,
    VARIANTS[safeVariant],
    sizeClass,
    disabled && "opacity-50 pointer-events-none cursor-not-allowed",
    className,
  );

  const content = (
    <>
      {LeftIcon && (
        <LeftIcon
          className="w-4 h-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
      {children}
      {RightIcon && (
        <RightIcon
          className="w-4 h-4 shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link
        to={disabled ? "#" : to}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={classes}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    const external = isExternalUrl(href);
    return (
      <a
        href={disabled ? undefined : href}
        target={external ? "_blank" : props.target}
        rel={external ? "noopener noreferrer" : props.rel}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : undefined}
        className={classes}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
}
