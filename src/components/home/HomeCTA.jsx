
import { ArrowUpRight, MessageCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../common/Container";
import Button from "../common/Button";
import Reveal from "../effects/Reveal";

export default function HomeCTA() {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#191A1E] px-6 py-14 text-center text-[#F3F0E9] sm:px-12 sm:py-20">
            <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
            <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-gold/10 blur-[110px]" />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-[#D7B779]">
                <Sparkles size={21} />
              </div>

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D7B779]">
                Your next digital project starts here
              </p>

              <h2 className="mt-5 font-display text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Make your next
                <br />
                <span className="italic text-[#D7B779]">
                  idea remarkable.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-white/55">
                Find the right digital foundation for your next project.
                Explore our templates or get in touch with the studio.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Button
                  as={Link}
                  to="/shop"
                  iconRight={ArrowUpRight}
                >
                  Explore templates
                </Button>

                <Button
                  as={Link}
                  to="/contact"
                  variant="outline"
                  icon={MessageCircle}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Talk to the studio
                </Button>
              </div>

              <div className="mt-12 border-t border-white/10 pt-5">
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                  VEYORA STUDIO · CRAFTING DIGITAL EXPERIENCES
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
