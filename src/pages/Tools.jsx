
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  LayoutDashboard,
  ListChecks,
  Palette,
  Search,
  Sparkles,
  Wrench,
} from "lucide-react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import { tools, toolCategories } from "../data/tools";

const iconMap = {
  LayoutDashboard,
  Palette,
  ListChecks,
  Code2,
};

function ToolCard({ tool, index }) {
  const Icon = iconMap[tool.icon] || Wrench;
  const available = tool.status === "Available";

  return (
    <Reveal delay={index * 0.06}>
      <article className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-gold/40 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
            <Icon size={20} />
          </div>

          <span
            className={`rounded-full border px-3 py-1.5 text-[9px] ${
              available
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
                : "border-border text-muted"
            }`}
          >
            {tool.status}
          </span>
        </div>

        <p className="mt-6 text-[9px] uppercase tracking-widest text-gold">
          {tool.category}
        </p>

        <h3 className="mt-2 font-display text-2xl">{tool.name}</h3>

        <p className="mt-3 text-xs leading-7 text-muted">
          {tool.description}
        </p>

        <div className="mt-5 border-t border-border pt-4">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider">
            Features
          </p>

          <ul className="space-y-2">
            {tool.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-[11px] text-muted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <button
            type="button"
            disabled={!available}
            className="inline-flex items-center gap-2 text-xs font-semibold text-gold transition hover:gap-3 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={() => {
              if (available) {
                window.location.href = "/contact";
              }
            }}
          >
            {available ? "Request access" : "Coming soon"}
            <ArrowUpRight size={14} />
          </button>
        </div>
      </article>
    </Reveal>
  );
}

export default function Tools() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesCategory =
        category === "All" || tool.category === category;

      const matchesSearch =
        !query ||
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-widest text-gold">
              <Wrench size={13} />
              Studio toolkit
            </span>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Useful tools for
              <br />
              <span className="gold-text italic">better workflows.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted">
              A growing collection of practical resources designed to support
              planning, design and website development.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow="Explore the toolkit"
            title="Studio"
            highlight="resources."
            description="Discover tools and resources being developed for creative professionals."
          />

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {toolCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2 text-[10px] transition ${
                    category === item
                      ? "border-gold bg-gold text-[#17191D]"
                      : "border-border bg-surface text-muted hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Find a tool..."
                aria-label="Search tools"
                className="w-full rounded-full border border-border bg-surface py-3 pl-10 pr-4 text-xs outline-none focus:border-gold"
              />
            </div>
          </div>

          {filteredTools.length ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredTools.map((tool, index) => (
                <ToolCard key={tool.id} tool={tool} index={index} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-border bg-surface-secondary/50 p-12 text-center">
              <Search className="mx-auto mb-3 text-muted" size={24} />
              <h3 className="font-display text-xl">No tools found</h3>
              <p className="mt-2 text-xs text-muted">
                Try another search or category.
              </p>
            </div>
          )}

          <div className="mt-12 rounded-2xl border border-gold/20 bg-gold/5 p-6 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-4">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gold/10 text-gold">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="font-display text-xl">
                    More resources are on the way.
                  </h3>
                  <p className="mt-2 max-w-xl text-xs leading-6 text-muted">
                    We're gradually expanding the toolkit with useful
                    resources for digital creators and developers.
                  </p>
                </div>
              </div>

              <a
                href="mailto:ayokanmbid@gmail.com"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
              >
                Suggest a tool
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
