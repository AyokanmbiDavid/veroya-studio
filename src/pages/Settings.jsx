
import { useAppStore } from "../store/useAppStore";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import {
  Settings as SettingsIcon,
  Sun,
  Moon,
  Monitor,
  Palette,
  ShieldCheck,
  Info,
  Check,
  RotateCcw,
} from "lucide-react";

const themeOptions = [
  {
    value: "light",
    label: "Light",
    description: "Warm and bright workspace",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Focused dark workspace",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    description: "Follow your device settings",
    icon: Monitor,
  },
];

function SettingsCard({ icon: Icon, title, description, children }) {
  return (
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="mb-6 flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-secondary text-gold">
          <Icon size={19} />
        </div>

        <div>
          <h2 className="font-semibold text-foreground">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}

export default function Settings() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          <SettingsIcon size={15} />
          Workspace preferences
        </div>

        <SectionHeading
          eyebrow="Personalise your workspace"
          title="Settings"
          description="Manage the appearance and basic preferences of your Veyora Studio experience."
        />
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <Reveal>
            <SettingsCard
              icon={Palette}
              title="Appearance"
              description="Choose how Veyora Studio looks on your device."
            >
              <div className="grid gap-3 sm:grid-cols-3">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  const selected = theme === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTheme(option.value)}
                      aria-pressed={selected}
                      className={`relative rounded-xl border p-4 text-left transition-all duration-200 ${
                        selected
                          ? "border-gold bg-gold/10"
                          : "border-border bg-background hover:border-gold/50"
                      }`}
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <Icon size={20} className={selected ? "text-gold" : "text-muted"} />
                        {selected && (
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-black">
                            <Check size={12} strokeWidth={3} />
                          </span>
                        )}
                      </div>

                      <p className="text-sm font-semibold text-foreground">
                        {option.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-border bg-background p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <Info size={15} className="text-gold" />
                  Current appearance
                </div>
                <p className="mt-2 text-sm text-muted">
                  {theme === "system"
                    ? "Your interface automatically follows your device's appearance preference."
                    : `Your interface is currently using ${theme} mode.`}
                </p>
              </div>
            </SettingsCard>
          </Reveal>

          <Reveal delay={0.08}>
            <SettingsCard
              icon={ShieldCheck}
              title="Privacy and data"
              description="Information about how this workspace currently operates."
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">Local preferences</p>
                    <p className="mt-1 text-xs text-muted">
                      Your selected theme is stored in this browser.
                    </p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[10px] font-semibold text-emerald-600">
                    Enabled
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-foreground">Account synchronisation</p>
                    <p className="mt-1 text-xs text-muted">
                      Cloud account preferences are not connected yet.
                    </p>
                  </div>
                  <span className="rounded-full bg-surface-secondary px-3 py-1 text-[10px] font-semibold text-muted">
                    Not connected
                  </span>
                </div>
              </div>
            </SettingsCard>
          </Reveal>
        </div>

        <div className="space-y-6">
          <Reveal delay={0.12}>
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="relative overflow-hidden border-b border-border bg-gradient-to-br from-gold/15 via-surface to-surface p-6">
                <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-gold/20" />
                <div className="pointer-events-none absolute -right-5 -top-5 h-24 w-24 rounded-full border border-gold/20" />

                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-background text-xl font-display font-bold text-gold">
                  V
                </div>

                <h2 className="relative mt-5 font-display text-2xl font-semibold text-foreground">
                  Veyora Studio
                </h2>
                <p className="relative mt-1 text-sm text-muted">
                  Crafting digital experiences.
                </p>
              </div>

              <div className="space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Workspace</span>
                  <span className="text-sm font-medium text-foreground">Creative Studio</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Version</span>
                  <span className="font-mono text-xs text-foreground">01.0</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Interface</span>
                  <span className="text-sm font-medium capitalize text-foreground">{theme}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted">Status</span>
                  <span className="flex items-center gap-2 text-xs font-semibold text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Operational
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="rounded-2xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2">
                <RotateCcw size={17} className="text-gold" />
                <h3 className="font-semibold text-foreground">Reset appearance</h3>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                Return the appearance preference to your device's default setting.
              </p>

              <button
                type="button"
                onClick={() => setTheme("system")}
                disabled={theme === "system"}
                className="mt-5 w-full rounded-xl border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-gold hover:text-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                Restore system theme
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </Container>
  );
}
