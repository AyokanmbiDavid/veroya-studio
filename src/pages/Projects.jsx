
import { useMemo, useState } from "react";
import { ArrowUpRight, Code2, ExternalLink, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import { projects, projectCategories } from "../data/projects";

function ProjectCard({ project, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft">
        <div
          className={`relative flex aspect-[1.35/1] items-center justify-center overflow-hidden bg-gradient-to-br ${project.gradient}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
          <div
            className="absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-[70px]"
            style={{ backgroundColor: project.accent }}
          />

          <div className="absolute left-4 top-4 flex items-center gap-2 text-[9px] uppercase tracking-widest text-white/50">
            <span>{project.year}</span>
            <span>/</span>
            <span>{project.category}</span>
          </div>

          <span
            className="relative font-display text-8xl tracking-[-0.08em] transition duration-500 group-hover:scale-110 sm:text-9xl"
            style={{ color: project.accent }}
          >
            {project.initials}
          </span>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between border-t border-white/10 pt-3 text-[9px] text-white/45">
            <span>VEYORA STUDIO</span>
            <span>{project.id.toUpperCase()}</span>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[9px] uppercase tracking-[0.17em] text-gold">
                {project.type}
              </p>
              <h3 className="mt-2 font-display text-2xl">{project.name}</h3>
            </div>

            <span className="rounded-full border border-border px-2.5 py-1 text-[9px] text-muted">
              {project.status}
            </span>
          </div>

          <p className="mt-4 text-xs leading-6 text-muted">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full bg-surface-secondary px-2.5 py-1.5 text-[9px] text-muted"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            {project.slug === "aurel" ? (
              <Link
                to="/shop/aurel"
                className="inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
              >
                Explore template
                <ArrowUpRight size={14} />
              </Link>
            ) : (
              <span className="text-[10px] text-muted">
                Studio concept
              </span>
            )}

            <Code2 size={15} className="text-muted" />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Projects() {
  const [category, setCategory] = useState("All");

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          category === "All" || project.category === category
      ),
    [category]
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-wider text-gold">
              <Sparkles size={13} />
              Selected explorations
            </div>

            <h1 className="max-w-4xl font-display text-5xl leading-tight tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Ideas brought
              <br />
              into <span className="gold-text italic">visual form.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted">
              Explore selected visual directions, digital concepts and
              original template projects from Veyora Studio.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="The project archive"
              title="Selected"
              highlight="work."
              description="A collection of creative directions and product concepts."
            />

            <span className="text-[10px] text-muted">
              {filteredProjects.length.toString().padStart(2, "0")} projects
            </span>
          </div>

          <div className="mt-9 flex flex-wrap gap-2">
            {projectCategories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full border px-4 py-2 text-[10px] font-medium transition ${
                  category === item
                    ? "border-gold bg-gold text-[#17191D]"
                    : "border-border bg-surface text-muted hover:border-gold/50 hover:text-gold"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-surface-secondary/50 p-6 text-center sm:p-9">
            <div className="mx-auto mb-5 grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
              <Sparkles size={19} />
            </div>

            <h2 className="font-display text-2xl">
              Have an idea worth building?
            </h2>

            <p className="mx-auto mt-3 max-w-lg text-xs leading-7 text-muted">
              We'd love to hear what you're working on. Get in touch and let's
              explore the possibilities.
            </p>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
            >
              Start a conversation
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
