
import { useState } from "react";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function AnnouncementBar({
  message = "Introducing AUREL — our first premium website template.",
  link = "/shop",
  linkLabel = "Explore",
  dismissible = true,
}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-40 border-b border-gold/15 bg-surface-secondary">
      <div className="page-container flex min-h-9 items-center justify-center gap-2 py-1.5 pr-9 text-center">
        <Sparkles size={13} className="shrink-0 text-gold" />

        <p className="text-[10px] leading-5 text-muted sm:text-xs">
          {message}
        </p>

        <Link
          to={link}
          className="inline-flex shrink-0 items-center gap-1 text-[10px] font-bold text-gold transition-all hover:gap-2 sm:text-xs"
        >
          {linkLabel}
          <ArrowUpRight size={12} />
        </Link>
      </div>

      {dismissible && (
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface hover:text-foreground"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}
