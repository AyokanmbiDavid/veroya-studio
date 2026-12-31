
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Compass,
  Lightbulb,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";

const values = [
  {
    icon: Target,
    title: "Purposeful design",
    description:
      "We believe every visual decision should have a purpose and contribute to the overall experience.",
  },
  {
    icon: Code2,
    title: "Thoughtful development",
    description:
      "We value organized, reusable code that makes digital products easier to understand and customize.",
  },
  {
    icon: Lightbulb,
    title: "Creative exploration",
    description:
      "We explore new visual directions and interactions to create experiences with a distinct identity.",
  },
  {
    icon: Workflow,
    title: "Practical execution",
    description:
      "A beautiful interface should also be functional, responsive and practical to work with.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand the purpose, audience and direction of the digital experience.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Establish the visual identity, layouts, hierarchy and interaction direction.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build the experience using reusable components and modern development tools.",
  },
  {
    number: "04",
    title: "Refine",
    description:
      "Review the details, responsive behavior and consistency across the experience.",
  },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-gold">
              <Sparkles size={13} />
              About Veyora Studio
            </span>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              We create digital
              <br />
              experiences with
              <br />
              <span className="gold-text italic">intention.</span>
            </h1>

            <p className="mt-7 max-w-2xl text-sm leading-8 text-muted sm:text-base">
              Veyora Studio is an independent digital creative brand focused on
              designing and developing premium website templates and thoughtful
              digital experiences.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button as={Link} to="/shop" iconRight={ArrowUpRight}>
                Explore our templates
              </Button>
              <Button as={Link} to="/contact" variant="outline">
                Get in touch
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <SectionHeading
                eyebrow="Who we are"
                title="Design meets"
                highlight="technology."
                description="A creative approach to building digital products that look considered and work with purpose."
              />
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="rounded-2xl border border-border bg-surface-secondary/50 p-6 sm:p-9">
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-gold/20 bg-gold/10 text-gold">
                    <Compass size={22} />
                  </div>
                  <span className="font-mono text-[10px] tracking-widest text-muted">
                    VEYORA / STUDIO
                  </span>
                </div>

                <h3 className="font-display text-3xl leading-tight sm:text-4xl">
                  Designed to stand out.
                  <br />
                  <span className="italic text-gold">Built to perform.</span>
                </h3>

                <p className="mt-6 text-sm leading-8 text-muted">
                  Our focus is on creating original website experiences that
                  combine strong visual direction with practical development.
                  We approach each concept as a complete digital product, from
                  its first visual idea to the structure of its source code.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-border pt-6">
                  <div>
                    <p className="font-display text-2xl">Design</p>
                    <p className="mt-1 text-[10px] text-muted">
                      Visual direction
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl">Develop</p>
                    <p className="mt-1 text-[10px] text-muted">
                      Digital execution
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-border bg-surface-secondary/40">
        <Container>
          <SectionHeading
            eyebrow="Our values"
            title="What drives"
            highlight="our work."
            description="The principles behind the experiences and products we create."
            align="center"
          />

          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal key={value.title} delay={index * 0.06}>
                  <article className="h-full rounded-2xl border border-border bg-surface p-5 transition hover:-translate-y-1 hover:border-gold/40">
                    <div className="mb-7 grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
                      <Icon size={19} />
                    </div>

                    <h3 className="font-display text-xl">{value.title}</h3>
                    <p className="mt-3 text-xs leading-7 text-muted">
                      {value.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="How we work"
                  title="From idea"
                  highlight="to experience."
                  description="A straightforward creative process that connects design thinking with development."
                />
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-2xl border border-border bg-[#191A1E] p-6 text-[#F3F0E9]">
                  <Sparkles className="mb-5 text-[#C5A66A]" size={23} />
                  <h3 className="font-display text-2xl">
                    Good work is in the details.
                  </h3>
                  <p className="mt-3 text-xs leading-7 text-white/55">
                    We care about the complete experience, not just the first
                    impression.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-3">
              {process.map((item, index) => (
                <Reveal key={item.number} delay={index * 0.07}>
                  <div className="flex gap-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
                    <span className="font-mono text-xs text-gold">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl">{item.title}</h3>
                      <p className="mt-2 text-xs leading-6 text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#191A1E] px-6 py-14 text-center text-[#F3F0E9] sm:px-12">
              <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />

              <div className="relative mx-auto max-w-2xl">
                <Sparkles className="mx-auto mb-5 text-[#C5A66A]" size={24} />
                <h2 className="font-display text-3xl sm:text-5xl">
                  Let's create something
                  <br />
                  <span className="italic text-[#C5A66A]">remarkable.</span>
                </h2>
                <p className="mx-auto mt-5 max-w-lg text-xs leading-7 text-white/55 sm:text-sm">
                  Explore our digital concepts or start a conversation about
                  your next project.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Button as={Link} to="/projects" iconRight={ArrowRight}>
                    View projects
                  </Button>
                  <Button
                    as={Link}
                    to="/contact"
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                  >
                    Contact us
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
