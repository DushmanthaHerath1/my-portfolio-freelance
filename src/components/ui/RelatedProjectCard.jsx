import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "../../utils/cn";

export function RelatedProjectCard({
  title,
  subtitle,
  image,
  imageAlt,
  to,
  onClick,
  className,
  ...props
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!title) return null;

  const showImage = Boolean(image) && failedSrc !== image;

  const classes = cn(
    "group w-full h-full text-left rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-md hover:border-light-primary transition-colors duration-surface-enter ease-surface-enter flex flex-col sm:flex-row items-stretch focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary",
    className,
  );

  const content = (
    <>
      <div className="sm:w-48 aspect-video sm:aspect-auto bg-light-surface-container border-b sm:border-b-0 sm:border-r border-light-outline-variant shrink-0 overflow-hidden">
        {showImage && (
          <img
            src={image}
            alt={imageAlt || `${title} preview`}
            loading="lazy"
            decoding="async"
            onError={() => setFailedSrc(image)}
            className="w-full h-full object-cover object-right"
          />
        )}
      </div>

      <div className="flex-1 p-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs min-w-0">
          <h3 className="font-title text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change ease-state-change">
            {title}
          </h3>
          {subtitle && (
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {subtitle}
            </p>
          )}
        </div>

        <ArrowRight
          className="w-5 h-5 text-light-primary shrink-0"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </>
  );

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes} {...props}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(classes, "cursor-pointer")}
      {...props}
    >
      {content}
    </button>
  );
}
