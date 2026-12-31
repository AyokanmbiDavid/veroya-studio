
import { ArrowRight } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  action,
  actionLabel = "Explore more",
  onAction,
  className = "",
}) {
  const centered = align === "center";

  return (
    <div
      className={`mb-8 flex flex-col gap-5 sm:mb-10 ${
        centered
          ? "items-center text-center"
          : "items-start justify-between sm:flex-row sm:items-end"
      } ${className}`}
    >
      <div className={`max-w-2xl ${centered ? "mx-auto" : ""}`}>
        {eyebrow && (
          <span className="eyebrow mb-3 inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {eyebrow}
          </span>
        )}

        <h2 className="font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl lg:text-5xl">
          {title}
        </h2>

        {description && (
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted sm:text-base">
            {description}
          </p>
        )}
      </div>

      {action && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all hover:gap-3"
        >
          {actionLabel}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
}
