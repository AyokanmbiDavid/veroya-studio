
import { ArrowDownUp, ChevronDown } from "lucide-react";

export default function SortDropdown({
  value,
  onChange,
  options = [],
  label = "Sort by",
  className = "",
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <ArrowDownUp
        size={15}
        className="pointer-events-none absolute left-3 text-muted"
      />

      <select
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        aria-label={label}
        className="h-10 min-w-36 appearance-none rounded-xl border border-border bg-surface-secondary py-2 pl-9 pr-9 text-xs font-medium text-foreground outline-none transition-colors hover:border-gold/40 focus:border-gold"
      >
        {options.map((option) => {
          const item =
            typeof option === "string"
              ? { label: option, value: option }
              : option;

          return (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          );
        })}
      </select>

      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-3 text-muted"
      />
    </div>
  );
}
