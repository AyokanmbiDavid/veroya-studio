
import { motion } from "framer-motion";
import { Laptop2, Moon, Sun } from "lucide-react";
import { useAppStore } from "../../store/useAppStore";

const themes = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Laptop2 },
];

export default function ThemeToggle({ compact = false }) {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  if (compact) {
    const isDark = theme === "dark";

    return (
      <button
        type="button"
        onClick={() => setTheme(isDark ? "light" : "dark")}
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        title={`Switch to ${isDark ? "light" : "dark"} theme`}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-all hover:border-gold/40 hover:text-gold"
      >
        <motion.span
          key={theme}
          initial={{ rotate: -35, opacity: 0, scale: 0.7 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
        >
          {isDark ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </button>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-1 rounded-2xl border border-border bg-surface-secondary p-1"
      aria-label="Theme selection"
    >
      {themes.map(({ value, label, icon: Icon }) => {
        const active = theme === value;

        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-label={`${label} theme`}
            aria-pressed={active}
            title={`${label} theme`}
            className={`relative flex h-9 items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium transition-colors ${
              active ? "text-foreground" : "text-muted hover:text-foreground"
            }`}
          >
            {active && (
              <motion.span
                layoutId="veyora-theme-indicator"
                className="absolute inset-0 rounded-xl border border-gold/20 bg-surface shadow-soft"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-2">
              <Icon size={15} />
              <span className="hidden sm:inline">{label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
