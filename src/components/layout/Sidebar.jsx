
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  X,
} from "lucide-react";
import {
  navigationGroups,
  sidebarBottomLinks,
  sidebarRailItems,
  workspaceInfo,
  navigationMeta,
} from "../../data/navigation";

export default function Sidebar({
  isOpen = false,
  onClose,
  className = "",
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const location = useLocation();

  const activePath = location.pathname;

  const linkClass = ({ isActive }) =>
    `group flex min-h-10 items-center gap-3 rounded-xl px-3 text-[12px] font-medium transition-all ${
      isActive
        ? "border border-gold/20 bg-gold/10 text-gold"
        : "border border-transparent text-muted hover:bg-surface-secondary hover:text-foreground"
    }`;

  return (
    <>
      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation backdrop"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh flex-col border-r border-border bg-surface transition-all duration-300 ease-smooth lg:sticky lg:top-0 lg:z-30 lg:h-screen ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        } ${collapsed ? "w-[76px]" : "w-[280px]"} ${className}`}
      >
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-border px-4">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/10 font-display text-xl font-semibold text-gold">
              V.
            </span>

            {!collapsed && (
              <span>
                <span className="block text-xs font-bold tracking-wide text-foreground">
                  VEYORA STUDIO
                </span>
                <span className="mt-0.5 block font-mono text-[9px] text-muted">
                  DIGITAL WORKSPACE
                </span>
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => {
              setCollapsed((value) => !value);
              setWorkspaceOpen(false);
            }}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface-secondary hover:text-foreground lg:flex"
          >
            {collapsed ? (
              <PanelLeftOpen size={16} />
            ) : (
              <PanelLeftClose size={16} />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-surface-secondary lg:hidden"
          >
            <X size={17} />
          </button>
        </div>

        <div className="relative shrink-0 p-3">
          <button
            type="button"
            onClick={() => setWorkspaceOpen((value) => !value)}
            className={`flex w-full items-center gap-3 rounded-xl border border-border bg-surface-secondary p-2.5 text-left transition-colors hover:border-gold/30 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gold/15 font-display text-lg text-gold">
              {workspaceInfo.initials}
            </span>

            {!collapsed && (
              <>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-semibold text-foreground">
                    {workspaceInfo.name}
                  </span>
                  <span className="mt-0.5 block truncate text-[10px] text-muted">
                    {workspaceInfo.description}
                  </span>
                </span>
                <ChevronDown
                  size={14}
                  className={`text-muted transition-transform ${
                    workspaceOpen ? "rotate-180" : ""
                  }`}
                />
              </>
            )}
          </button>

          {workspaceOpen && !collapsed && (
            <div className="absolute left-3 right-3 top-full z-20 mt-2 rounded-xl border border-border bg-surface p-3 shadow-elevated">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <CircleDot size={14} className="text-success" />
                Workspace active
              </div>
              <p className="mt-2 font-mono text-[10px] text-muted">
                {navigationMeta.version} · {navigationMeta.status}
              </p>
            </div>
          )}
        </div>

        <nav className="hide-scrollbar min-h-0 flex-1 overflow-y-auto px-3 pb-4">
          {!collapsed ? (
            <div className="space-y-6">
              {navigationGroups.map((group) => (
                <section key={group.title}>
                  <p className="mb-2 px-3 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted/70">
                    {group.title}
                  </p>

                  <div className="space-y-1">
                    {group.items.map(({ label, path, icon: Icon }) => (
                      <NavLink
                        key={path}
                        to={path}
                        end={path === "/"}
                        onClick={onClose}
                        className={linkClass}
                      >
                        <Icon size={16} strokeWidth={1.8} />
                        <span className="flex-1">{label}</span>
                        {activePath === path && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-gold" />
                        )}
                      </NavLink>
                    ))}
                  </div>
                </section>
              ))}

              <section>
                <p className="mb-2 px-3 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-muted/70">
                  Preferences
                </p>

                <div className="space-y-1">
                  {sidebarBottomLinks.map(({ label, path, icon: Icon }) => (
                    <NavLink
                      key={path}
                      to={path}
                      onClick={onClose}
                      className={linkClass}
                    >
                      <Icon size={16} strokeWidth={1.8} />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 pt-2">
              {sidebarRailItems.map(({ label, path, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  title={label}
                  aria-label={label}
                  onClick={onClose}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all ${
                    activePath === path
                      ? "bg-gold/10 text-gold"
                      : "text-muted hover:bg-surface-secondary hover:text-foreground"
                  }`}
                >
                  <Icon size={17} />
                </Link>
              ))}
            </div>
          )}
        </nav>

        <div className="shrink-0 border-t border-border p-3">
          <div
            className={`flex items-center gap-3 rounded-xl bg-surface-secondary p-2.5 ${
              collapsed ? "justify-center" : ""
            }`}
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gold/15 text-gold">
              <Sparkles size={17} />
            </span>

            {!collapsed && (
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold text-foreground">
                  Crafted with purpose
                </span>
                <span className="mt-0.5 block text-[10px] text-muted">
                  Veyora Studio
                </span>
              </span>
            )}

            {!collapsed && (
              <ChevronRight size={14} className="text-muted" />
            )}
          </div>
        </div>
      </aside>
    </>
  );
}
