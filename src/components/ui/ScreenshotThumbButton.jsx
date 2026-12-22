import { useState } from "react";
import { cn } from "../../utils/cn";

function formatIndex(index) {
  if (typeof index === "string") return index;
  if (typeof index === "number" && Number.isFinite(index)) {
    return String(index).padStart(2, "0");
  }
  return "01";
}

export function ScreenshotThumbButton({
  index = 1,
  title,
  image,
  imageAlt,
  active = false,
  onClick,
  className,
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showImage = Boolean(image) && failedSrc !== image;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={Boolean(active)}
      onClick={onClick}
      className={cn(
        "group w-full text-left rounded-lg bg-light-surface-container-lowest p-gutter-sm flex items-center gap-gutter-md shadow-sm cursor-pointer transition-colors duration-state-change ease-state-change focus-visible:outline- focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary",
        active
          ? "border-2 border-light-primary"
          : "border border-light-outline-variant hover:border-light-primary",
        className,
      )}
      {...props}
    >
      <div className="w-24 aspect-video rounded-default bg-light-surface-container shrink-0 border border-light-outline-variant overflow-hidden">
        {showImage && (
          <img
            src={image}
            alt={imageAlt || `Thumbnail: ${title || "Screenshot"}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedSrc(image)}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="min-w-0 flex flex-col gap-gutter-xs">
        <span
          className={cn(
            "font-code text-code-md tabular-nums",
            active ? "text-light-primary" : "text-light-on-surface-variant",
          )}
        >
          {formatIndex(index)}
        </span>
        {title && (
          <span className="font-label text-label-md text-light-on-surface truncate">
            {title}
          </span>
        )}
      </div>
    </button>
  );
}
