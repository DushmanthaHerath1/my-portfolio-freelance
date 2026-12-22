import { cn } from "../../utils/cn";
import { Card } from "./Card";
import { IconBadge } from "./IconBadge";

export function FeatureCard({ icon, title, description, className, ...props }) {
  if (!title && !description) return null;

  return (
    <Card
      className={cn("h-full flex flex-col gap-gutter-sm", className)}
      {...props}
    >
      {icon && <IconBadge variant="tonalCircle" icon={icon} />}

      {title && (
        <h3 className="font-title text-title-lg text-light-on-surface">
          {title}
        </h3>
      )}

      {description && (
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          {description}
        </p>
      )}
    </Card>
  );
}
