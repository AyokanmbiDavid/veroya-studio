
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2, Command, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import Button from "../common/Button";
import Reveal from "../effects/Reveal";

const codeLines = [
  { number: "01", code: "const experience = {" },
  { number: "02", code: '  design: "intentional",' },
  { number: "03", code: '  performance: "optimized",' },
  { number: "04", code: '  experience: "exceptional"' },
  { number: "05", code: "};" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pb-32 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
      <div className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[300px] w-[300px] rounded-full bg-gold/5 blur-[110px]" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl">
            <Reveal>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                <Sparkles size={13} />
                Independent digital studio
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="font-display text-5xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
                Digital ideas,
                <br />
                <span className="gold-text italic">beautifully</span>
                <br />
                engineered.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-lg text-sm leading-7 text-muted sm:text-base">
                We create thoughtful digital experiences and premium website
                templates that bring ambitious ideas to life.
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Button as={Link} to="/shop" iconRight={ArrowUpRight}>
                  Explore templates
                </Button>
                <Button as={Link} to="/projects" variant="outline">
                  View our work
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.32}>
              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-6">
                <div>
                  <p className="font-display text-2xl">01</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                    Featured template
                  </p>
                </div>
                <div className="h-9 w-px bg-border" />
                <div>
                  <p className="font-display text-2xl">React</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                    Built for developers
                  </p>
                </div>
                <div className="h-9 w-px bg-border" />
                <div>
                  <p className="font-display text-2xl">∞</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted">
                    Creative possibilities
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal direction="left" delay={0.18}>
            <div className="relative mx-auto w-full max-w-[530px]">
              <div className="absolute -inset-5 rounded-[32px] bg-gold/5 blur-2xl" />

              <motion.div
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-soft"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3 sm:px-5">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                    </div>
                    <span className="ml-2 text-[10px] text-muted">
                      veyora / workspace
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted">
                    <Command size={12} />
                    <span className="text-[10px]">01</span>
                  </div>
                </div>

                <div className="grid grid-cols-[1fr_1.25fr]">
                  <div className="border-r border-border p-4 sm:p-6">
                    <div className="mb-7 flex items-center gap-2">
                      <div className="grid h-7 w-7 place-items-center rounded-lg bg-gold/15 text-gold">
                        <Code2 size={14} />
                      </div>
                      <span className="text-xs font-semibold">Workspace</span>
                    </div>

                    <p className="mb-3 text-[9px] uppercase tracking-[0.18em] text-muted">
                      Navigation
                    </p>

                    {["Overview", "Components", "Projects", "Resources"].map(
                      (item, index) => (
                        <div
                          key={item}
                          className={`mb-1 rounded-lg px-2.5 py-2 text-[10px] ${
                            index === 0
                              ? "bg-gold/10 text-gold"
                              : "text-muted"
                          }`}
                        >
                          {item}
                        </div>
                      )
                    )}

                    <div className="mt-9 border-t border-border pt-4">
                      <p className="text-[9px] uppercase tracking-wider text-muted">
                        System status
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-[10px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        All systems ready
                      </div>
                    </div>
                  </div>

                  <div className="min-w-0 p-4 sm:p-6">
                    <div className="mb-7 flex items-center justify-between">
                      <div>
                        <p className="text-[9px] uppercase tracking-wider text-muted">
                          Your creative space
                        </p>
                        <h3 className="mt-1 font-display text-lg sm:text-xl">
                          Build something
                          <br />
                          remarkable.
                        </h3>
                      </div>
                      <Sparkles size={19} className="text-gold" />
                    </div>

                    <div className="overflow-hidden rounded-xl border border-border bg-background">
                      <div className="border-b border-border px-3 py-2 text-[9px] text-muted">
                        experience.js
                      </div>
                      <div className="space-y-3 p-3 font-mono text-[9px] leading-5 sm:text-[10px]">
                        {codeLines.map((line) => (
                          <div key={line.number} className="flex gap-3">
                            <span className="text-muted/60">{line.number}</span>
                            <span
                              className={
                                line.code.includes('"')
                                  ? "text-gold"
                                  : "text-foreground/80"
                              }
                            >
                              {line.code}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-border bg-surface-secondary p-3">
                        <p className="text-[9px] text-muted">Design system</p>
                        <p className="mt-1 text-xs font-semibold">Consistent</p>
                      </div>
                      <div className="rounded-xl border border-border bg-surface-secondary p-3">
                        <p className="text-[9px] text-muted">Experience</p>
                        <p className="mt-1 text-xs font-semibold">Responsive</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[9px] text-muted sm:px-5">
                  <span>VEYORA STUDIO / CREATIVE WORKSPACE</span>
                  <span>DESIGN · DEVELOP · DEPLOY</span>
                </div>
              </motion.div>

              <div className="absolute -bottom-7 -left-5 hidden rounded-xl border border-border bg-surface px-4 py-3 shadow-soft sm:block">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-lg bg-gold/10 text-gold">
                    <Sparkles size={17} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Made with intention</p>
                    <p className="mt-1 text-[9px] text-muted">
                      Every detail matters.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-24 flex items-center justify-between border-t border-border pt-5">
          <span className="text-[9px] uppercase tracking-[0.2em] text-muted">
            Scroll to explore
          </span>
          <ArrowDown size={15} className="animate-bounce text-gold" />
        </div>
      </Container>
    </section>
  );
}
