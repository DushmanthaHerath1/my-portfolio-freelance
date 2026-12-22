/**
 * Safely joins CSS class names while ignoring falsy values
 * (false, null, undefined, "").
 *
 * Example:
 *   cn("px-gutter-md", isActive && "bg-light-primary", className)
 */
export function cn(...inputs) {
  return inputs
    .flat(Infinity)
    .filter((value) => typeof value === "string" && value.trim().length > 0)
    .join(" ");
}
