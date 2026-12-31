
import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import Reveal from "../effects/Reveal";

const featured = {
  name: "AUREL",
  category: "Creative agency website",
  description:
    "A refined digital presence for creative studios, agencies and independent professionals.",
  tags: ["React", "Responsive", "Multi-page"],
  slug: "aurel",
};

export default function FeaturedProducts() {
  return (
    <section className="section-space border-y border-border bg-surface-secondary/40">
      <Container>
        <SectionHeading
          eyebrow="Featured release / 001"
          title="A template with"
          highlight="character."
          description="Carefully designed digital foundations for people who take their online presence seriously."
        />

        <Reveal delay={0.12}>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-h-[320px] overflow-hidden border-b border-border bg-[#18191D] p-5 text-[#F3F0E9] sm:p-8 lg:border-b-0 lg:border-r">
              <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/15 blur-[90px]" />

              <div className="relative flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/50">
                  Veyora original / 001
                </span>
                <span className="rounded-full border border-white/15 px-3 py-1 text-[9px] text-white/70">
                  Preview concept
                </span>
              </div>

              <div className="relative flex min-h-[260px] flex-col justify-center py-12">
                <p className="mb-4 text-[10px] uppercase tracking-[0.25em] text-[#C5A66A]">
                  Creative direction · Digital experiences
                </p>
                <h3 className="font-display text-6xl tracking-[-0.06em] sm:text-8xl">
                  AUREL<span className="text-[#C5A66A]">.</span>
                </h3>
                <p className="mt-4 max-w-sm text-xs leading-6 text-white/55 sm:text-sm">
                  The digital home for modern creative minds.
                </p>
              </div>

              <div className="relative flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-[9px] tracking-widest text-white/45">
                  DESIGNED TO STAND OUT
                </span>
                <span className="text-[9px] text-[#C5A66A]">
                  BUILT TO PERFORM
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
              <div className="mb-5 flex items-center gap-2 text-gold">
                <Sparkles size={15} />
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                  First collection
                </span>
              </div>

              <h3 className="font-display text-4xl tracking-tight sm:text-5xl">
                AUREL
              </h3>
              <p className="mt-2 text-xs uppercase tracking-widest text-muted">
                Premium creative studio template
              </p>

              <p className="mt-6 text-sm leading-7 text-muted">
                A complete website concept built for creative agencies,
                designers and digital professionals. AUREL combines editorial
                typography, thoughtful layouts and modern interactions.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {featured.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1.5 text-[10px] text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Button as={Link} to={`/shop/${featured.slug}`} iconRight={ArrowUpRight}>
                  Discover AUREL
                </Button>
                <Button as={Link} to="/shop" variant="outline" icon={Layers3}>
                  Browse collection
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
