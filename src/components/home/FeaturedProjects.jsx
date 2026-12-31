
import { ArrowUpRight, ExternalLink, LayoutTemplate } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import Reveal from "../effects/Reveal";

const projects = [
  {
    number: "01",
    name: "AUREL",
    type: "Creative studio template",
    description: "An editorial-inspired digital identity for creative businesses.",
    style: "from-[#25221E] via-[#343027] to-[#17191D]",
    mark: "A.",
    accent: "text-[#D4B77F]",
  },
  {
    number: "02",
    name: "FORME",
    type: "Digital concept",
    description: "A minimal visual direction exploring form, balance and space.",
    style: "from-[#343638] via-[#24282C] to-[#18191D]",
    mark: "F",
    accent: "text-[#D8D5CA]",
  },
  {
    number: "03",
    name: "MONOGRAPH",
    type: "Editorial concept",
    description: "A clean editorial experience for stories and creative work.",
    style: "from-[#3A3027] via-[#25221F] to-[#17191D]",
    mark: "M.",
    accent: "text-[#C9A76A]",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="section-space border-y border-border bg-surface-secondary/40">
      <Container>
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected explorations"
            title="Ideas in"
            highlight="visual form."
            description="A look at the visual directions and digital concepts shaping our studio."
          />
          <Button as={Link} to="/projects" variant="outline" iconRight={ArrowUpRight}>
            Explore projects
          </Button>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.08}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition hover:-translate-y-1 hover:shadow-soft">
                <div
                  className={`relative flex aspect-[1.18/1] items-center justify-center overflow-hidden bg-gradient-to-br ${project.style}`}
                >
                  <div className="absolute inset-0 bg-tech-grid opacity-40" />
                  <div className="absolute left-4 top-4 text-[9px] uppercase tracking-[0.2em] text-white/40">
                    Concept / {project.number}
                  </div>
                  <div className="absolute right-4 top-4 rounded-full border border-white/15 p-2 text-white/60">
                    <ExternalLink size={13} />
                  </div>

                  <div
                    className={`relative font-display text-7xl tracking-[-0.08em] transition duration-500 group-hover:scale-110 ${project.accent}`}
                  >
                    {project.mark}
                  </div>

                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-[9px] uppercase tracking-widest text-white/45">
                    <LayoutTemplate size={12} />
                    Visual direction
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <h3 className="font-display text-xl">{project.name}</h3>
                    <span className="text-[9px] uppercase tracking-wider text-muted">
                      {project.number}
                    </span>
                  </div>
                  <p className="text-[10px] uppercase tracking-wider text-gold">
                    {project.type}
                  </p>
                  <p className="mt-3 text-xs leading-6 text-muted">
                    {project.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
