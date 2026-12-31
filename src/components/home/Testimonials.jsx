
import { Quote, Target, WandSparkles, Workflow } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../effects/Reveal";

const principles = [
  {
    icon: Target,
    title: "Purpose before decoration",
    text: "A strong digital experience starts with clarity. Every element should help communicate, guide or support the user.",
  },
  {
    icon: Workflow,
    title: "Structure creates freedom",
    text: "Clean architecture and reusable components give developers more room to customize and experiment.",
  },
  {
    icon: WandSparkles,
    title: "Details define the experience",
    text: "The small things matter: transitions, spacing, responsive behavior and the way everything works together.",
  },
];

export default function Testimonials() {
  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          eyebrow="What we believe"
          title="Our work starts"
          highlight="with principles."
          description="The ideas behind every digital experience we create."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="relative mt-12 overflow-hidden rounded-2xl border border-border bg-surface-secondary/70 p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/10 blur-[90px]" />

            <Quote className="mb-8 text-gold" size={28} />

            <div className="grid gap-8 md:grid-cols-3">
              {principles.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`relative ${
                      index > 0
                        ? "border-t border-border pt-7 md:border-l md:border-t-0 md:pl-7 md:pt-0"
                        : ""
                    }`}
                  >
                    <Icon size={20} className="mb-5 text-gold" />
                    <h3 className="font-display text-xl">{item.title}</h3>
                    <p className="mt-3 text-xs leading-7 text-muted sm:text-sm">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
