
import {
  Code2,
  Component,
  Gauge,
  Layers3,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../effects/Reveal";

const principles = [
  {
    icon: Sparkles,
    number: "01",
    title: "Intentional design",
    description:
      "Every layout, interaction and visual detail has a purpose. No unnecessary decoration.",
  },
  {
    icon: Code2,
    number: "02",
    title: "Developer-friendly code",
    description:
      "Organized React architecture and reusable components make customization easier.",
  },
  {
    icon: Gauge,
    number: "03",
    title: "Responsive experiences",
    description:
      "Thoughtful layouts designed to adapt across mobile, tablet and desktop screens.",
  },
  {
    icon: Component,
    number: "04",
    title: "Reusable foundations",
    description:
      "Flexible sections and components help you shape the template around your own ideas.",
  },
  {
    icon: ShieldCheck,
    number: "05",
    title: "Practical documentation",
    description:
      "Clear setup guidance and useful notes help you understand and work with your purchase.",
  },
  {
    icon: Layers3,
    number: "06",
    title: "Attention to detail",
    description:
      "Consistent spacing, typography and interactions create a more cohesive product.",
  },
];

export default function WhyVeyora() {
  return (
    <section className="section-space">
      <Container>
        <SectionHeading
          eyebrow="The Veyora approach"
          title="More than a"
          highlight="pretty interface."
          description="We believe good digital products should look considered, feel intuitive and remain practical to build with."
          align="center"
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.number} delay={index * 0.06}>
                <article className="group h-full rounded-2xl border border-border bg-surface p-5 transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft sm:p-6">
                  <div className="mb-7 flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold/20 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-white">
                      <Icon size={19} strokeWidth={1.7} />
                    </div>
                    <span className="font-mono text-[10px] text-muted/70">
                      /{item.number}
                    </span>
                  </div>

                  <h3 className="font-display text-xl">{item.title}</h3>
                  <p className="mt-3 text-xs leading-6 text-muted sm:text-sm">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
