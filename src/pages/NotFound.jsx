
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import Reveal from "../components/effects/Reveal";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[75vh] items-center overflow-hidden py-20">
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-[110px]" />

      <Container className="relative">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-2xl border border-gold/20 bg-gold/10 text-gold">
              <Compass size={25} />
            </div>

            <p className="font-mono text-xs tracking-[0.25em] text-gold">
              ERROR 404
            </p>

            <h1 className="mt-5 font-display text-7xl tracking-[-0.07em] sm:text-9xl">
              4<span className="gold-text italic">0</span>4
            </h1>

            <h2 className="mt-5 font-display text-2xl sm:text-3xl">
              This page went off the map.
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-muted">
              The page you're looking for doesn't exist, may have moved or
              might no longer be available.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button as={Link} to="/">
                <ArrowLeft size={15} />
                Back home
              </Button>
              <Button as={Link} to="/shop" variant="outline" iconRight={ArrowUpRight}>
                Explore templates
              </Button>
            </div>

            <p className="mt-10 font-mono text-[9px] tracking-widest text-muted">
              VEYORA STUDIO / END OF ROUTE
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
