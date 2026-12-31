
import { Search, X } from "lucide-react";

export default function SearchInput({
  value = "",
  onChange,
  placeholder = "Search anything...",
  size = "md",
  className = "",
  disabled = false,
}) {
  const sizes = {
    sm: "h-9 text-xs",
    md: "h-11 text-sm",
    lg: "h-[52px] text-sm",
  };

  return (
    <div
      className={`group flex items-center gap-3 rounded-xl border border-border bg-surface-secondary px-3.5 transition-all focus-within:border-gold/60 focus-within:ring-2 focus-within:ring-gold/10 ${
        sizes[size] || sizes.md
      } ${disabled ? "opacity-50" : ""} ${className}`}
    >
      <Search
        size={17}
        className="shrink-0 text-muted transition-colors group-focus-within:text-gold"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className="h-full min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange?.("")}
          aria-label="Clear search"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-tertiary hover:text-foreground"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
