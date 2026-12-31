
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Command,
  Menu,
  Search,
  X,
} from "lucide-react";
import { useState } from "react";
import ThemeToggle from "../common/ThemeToggle";

export default function Navbar({
  onMenuClick,
  onSearch,
  searchQuery = "",
}) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-2xl">
      <div className="flex h-[68px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="icon-button lg:hidden"
          >
            <Menu size={19} />
          </button>

          <Link to="/" className="group flex shrink-0 items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 font-display text-xl font-semibold text-gold transition-all group-hover:shadow-gold">
              V.
            </span>

            <span className="hidden sm:block">
              <span className="block text-sm font-bold tracking-tight text-foreground">
                VEYORA
              </span>
              <span className="block font-mono text-[8px] tracking-[0.22em] text-muted">
                DIGITAL STUDIO
              </span>
            </span>
          </Link>

          <div className="ml-3 hidden h-7 w-px bg-border md:block" />

          <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted md:block">
            Creative workspace
          </span>
        </div>

        <div className="hidden w-full max-w-md lg:block">
          <div className="group flex h-10 items-center gap-3 rounded-xl border border-border bg-surface-secondary px-3 transition-all focus-within:border-gold/50 focus-within:ring-2 focus-within:ring-gold/10">
            <Search size={16} className="text-muted group-focus-within:text-gold" />
            <input
              value={searchQuery}
              onChange={(event) => onSearch?.(event.target.value)}
              placeholder="Search templates, projects..."
              className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted"
            />
            <span className="flex items-center gap-1 rounded-md border border-border px-1.5 py-1 font-mono text-[9px] text-muted">
              <Command size={10} /> K
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((current) => !current)}
            aria-label="Toggle search"
            className="icon-button lg:hidden"
          >
            {searchOpen ? <X size={17} /> : <Search size={17} />}
          </button>

          <ThemeToggle compact />

          <Link
            to="/contact"
            className="hidden h-10 items-center gap-2 rounded-xl bg-gold px-4 text-xs font-bold text-[#171717] shadow-gold transition-all hover:bg-gold-light sm:inline-flex"
          >
            Let's talk
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-border bg-background p-3 lg:hidden">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-border bg-surface-secondary px-3">
            <Search size={16} className="text-muted" />
            <input
              autoFocus
              value={searchQuery}
              onChange={(event) => onSearch?.(event.target.value)}
              placeholder="Search Veyora..."
              className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
            />
          </div>
        </div>
      )}
    </header>
  );
}
