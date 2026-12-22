import { useId } from "react";
import { cn } from "../../utils/cn";

const BASE_CONTROL_CLASSES =
  "w-full rounded-lg border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm text-light-on-surface font-body text-body-md placeholder:text-light-outline transition-colors duration-state-change ease-state-change focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-light-surface-container";

const ERROR_CONTROL_CLASSES =
  "border-light-error focus:border-light-error focus:ring-light-error/20";

function FieldWrapper({
  id,
  label,
  required,
  helperText,
  error,
  describedById,
  className,
  children,
}) {
  return (
    <div className={cn("flex flex-col gap-gutter-xs", className)}>
      {label && (
        <label
          htmlFor={id}
          className="font-label text-label-md text-light-on-surface"
        >
          {label}
          {required && (
            <span className="text-light-error ml-gutter-xs" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {children}

      {error ? (
        <p
          id={describedById}
          role="alert"
          className="font-label text-label-sm text-light-error"
        >
          {error}
        </p>
      ) : (
        helperText && (
          <p
            id={describedById}
            className="font-label text-label-sm text-light-on-surface-variant"
          >
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export function Input({
  id,
  label,
  type = "text",
  required = false,
  helperText,
  error,
  wrapperClassName,
  className,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const describedById = error || helperText ? `${fieldId}-desc` : undefined;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      describedById={describedById}
      className={wrapperClassName}
    >
      <input
        id={fieldId}
        type={type}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedById}
        className={cn(
          BASE_CONTROL_CLASSES,
          error && ERROR_CONTROL_CLASSES,
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}

export function Textarea({
  id,
  label,
  rows = 3,
  required = false,
  helperText,
  error,
  wrapperClassName,
  className,
  ...props
}) {
  const generatedId = useId();
  const fieldId = id || generatedId;
  const describedById = error || helperText ? `${fieldId}-desc` : undefined;

  return (
    <FieldWrapper
      id={fieldId}
      label={label}
      required={required}
      helperText={helperText}
      error={error}
      describedById={describedById}
      className={wrapperClassName}
    >
      <textarea
        id={fieldId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={describedById}
        className={cn(
          BASE_CONTROL_CLASSES,
          "resize-y",
          error && ERROR_CONTROL_CLASSES,
          className,
        )}
        {...props}
      />
    </FieldWrapper>
  );
}
