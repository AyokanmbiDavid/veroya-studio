
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  ExternalLink,
  FileCode2,
  Layers3,
  MonitorSmartphone,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import Container from "../components/common/Container";
import Button from "../components/common/Button";
import Reveal from "../components/effects/Reveal";
import SectionHeading from "../components/common/SectionHeading";
import { products } from "../data/products";

const benefits = [
  {
    icon: Code2,
    title: "Developer-friendly",
    description: "Organized React components and a maintainable project structure.",
  },
  {
    icon: MonitorSmartphone,
    title: "Responsive layouts",
    description: "Designed to adapt to mobile, tablet and desktop screens.",
  },
  {
    icon: Layers3,
    title: "Reusable sections",
    description: "Flexible interface sections that can be adapted to your brand.",
  },
  {
    icon: Zap,
    title: "Modern interactions",
    description: "Thoughtful animations and interactive interface details.",
  },
];

const questions = [
  {
    question: "What will I receive?",
    answer:
      "The planned AUREL package includes React source code, reusable components and setup documentation. The final downloadable package will be confirmed when the product is released.",
  },
  {
    question: "Can I customize the template?",
    answer:
      "AUREL is being designed as a customizable React project. You will be able to adapt its content, colors, sections and other supported elements.",
  },
  {
    question: "Is AUREL currently available?",
    answer:
      "AUREL is currently listed as coming soon. Purchase and download options will become available after the product release.",
  },
  {
    question: "Where can I find the licensing information?",
    answer:
      "You can review the Veyora Studio licensing page for the intended usage terms and conditions.",
  },
];

function ProductVisual({ product }) {
  return (
    <div
      className={`relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${product.gradient} sm:min-h-[390px]`}
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
      <div
        className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full opacity-20 blur-[100px]"
        style={{ backgroundColor: product.accent }}
      />

      <div className="relative text-center">
        <p className="mb-5 text-[9px] uppercase tracking-[0.3em] text-white/45">
          VEYORA STUDIO / ORIGINAL COLLECTION
        </p>
        <h2
          className="font-display text-8xl tracking-[-0.09em] sm:text-[120px]"
          style={{ color: product.accent }}
        >
          {product.initials}
        </h2>
        <p className="mt-5 text-[10px] uppercase tracking-[0.25em] text-white/50">
          {product.name} — {product.type}
        </p>
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between border-t border-white/10 pt-4 text-[9px] tracking-widest text-white/40">
        <span>DESIGNED WITH INTENTION</span>
        <span>VEYORA / 001</span>
      </div>
    </div>
  );
}

function ProductAccordion({ question, answer, open, onClick }) {
  return (
    <div className="border-b border-border">
      <button
        type="button"
        onClick={onClick}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-sm font-medium">{question}</span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-muted transition-transform ${
            open ? "rotate-180 text-gold" : ""
          }`}
        />
      </button>

      <motion.div
        initial={false}
        animate={{
          height: open ? "auto" : 0,
          opacity: open ? 1 : 0,
        }}
        className="overflow-hidden"
      >
        <p className="max-w-2xl pb-5 text-xs leading-7 text-muted">
          {answer}
        </p>
      </motion.div>
    </div>
  );
}

export default function ProductDetails() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const [openQuestion, setOpenQuestion] = useState(0);

  if (!product) {
    return (
      <Container className="py-24">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-surface-secondary text-gold">
            <PackageCheck size={24} />
          </div>
          <h1 className="font-display text-3xl">Product not found</h1>
          <p className="mt-3 text-sm leading-7 text-muted">
            This product may have been moved or is no longer listed.
          </p>
          <Button as={Link} to="/shop" className="mt-7" icon={ArrowLeft}>
            Back to shop
          </Button>
        </div>
      </Container>
    );
  }

  const isAvailable = product.status === "Available";

  return (
    <>
      <section className="border-b border-border py-5">
        <Container>
          <div className="flex flex-wrap items-center gap-2 text-[10px] text-muted">
            <Link to="/" className="transition hover:text-gold">
              Home
            </Link>
            <span>/</span>
            <Link to="/shop" className="transition hover:text-gold">
              Shop
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <Link
            to="/shop"
            className="mb-8 inline-flex items-center gap-2 text-xs text-muted transition hover:text-gold"
          >
            <ArrowLeft size={14} />
            Back to collection
          </Link>

          <div className="grid items-start gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <Reveal>
              <ProductVisual product={product} />

              <div className="mt-3 grid grid-cols-3 gap-2">
                {["Design direction", "Interface system", "Experience"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="rounded-xl border border-border bg-surface-secondary/50 px-2 py-3 text-center"
                    >
                      <span className="block text-[9px] text-muted">
                        0{index + 1}
                      </span>
                      <span className="mt-1 block text-[9px] font-medium sm:text-[10px]">
                        {item}
                      </span>
                    </div>
                  )
                )}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1}>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-gold/25 bg-gold/5 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-gold">
                  {product.category}
                </span>
                <span className="rounded-full border border-border px-3 py-1.5 text-[9px] uppercase tracking-wider text-muted">
                  {product.status}
                </span>
              </div>

              <h1 className="mt-6 font-display text-5xl tracking-[-0.05em] sm:text-6xl">
                {product.name}
                <span className="text-gold">.</span>
              </h1>

              <p className="mt-3 text-xs uppercase tracking-[0.18em] text-muted">
                {product.type}
              </p>

              <p className="mt-7 text-sm leading-8 text-muted">
                {product.longDescription || product.description}
              </p>

              <div className="mt-8 rounded-2xl border border-border bg-surface-secondary/50 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-muted">
                      Product availability
                    </p>
                    <p className="mt-1 font-display text-2xl">
                      {isAvailable && product.price != null
                        ? `₦${Number(product.price).toLocaleString("en-NG")}`
                        : "Coming soon"}
                    </p>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-gold/10 text-gold">
                    <Sparkles size={20} />
                  </div>
                </div>

                <p className="mt-3 text-xs leading-6 text-muted">
                  {isAvailable
                    ? "This product is available. Contact the studio for purchase information."
                    : "This product is not yet available for purchase. Release information will be announced here."}
                </p>

                <div className="mt-5">
                  {isAvailable ? (
                    <Button
                      as={Link}
                      to="/contact"
                      fullWidth
                      iconRight={ArrowUpRight}
                    >
                      Enquire about purchase
                    </Button>
                  ) : (
                    <Button
                      as={Link}
                      to="/contact"
                      fullWidth
                      variant="outline"
                      iconRight={ArrowUpRight}
                    >
                      Contact us about AUREL
                    </Button>
                  )}
                </div>
              </div>

              <div className="mt-7 space-y-3">
                {[
                  "Developer-focused project structure",
                  "Responsive design direction",
                  "Reusable interface components",
                  "Documentation planned for release",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-xs">
                    <Check size={14} className="shrink-0 text-gold" />
                    <span className="text-muted">{item}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-border bg-surface-secondary/40">
        <Container>
          <SectionHeading
            eyebrow="Product overview"
            title="Built around"
            highlight="the details."
            description="A closer look at the foundations and experience planned for this template."
          />

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <Reveal key={benefit.title} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-border bg-surface p-5">
                    <div className="mb-6 grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-display text-lg">{benefit.title}</h3>
                    <p className="mt-3 text-xs leading-6 text-muted">
                      {benefit.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="What's included"
                title="A considered"
                highlight="foundation."
                description="Explore the planned pages and technology behind this product."
              />

              <div className="mt-8 rounded-2xl border border-border bg-surface p-5">
                <div className="mb-5 flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gold/10 text-gold">
                    <FileCode2 size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">Included pages</h3>
                    <p className="mt-1 text-[10px] text-muted">
                      Planned website structure
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {product.pages.map((page, index) => (
                    <div
                      key={page}
                      className="flex items-center gap-2 rounded-xl bg-surface-secondary px-3 py-3 text-xs"
                    >
                      <span className="font-mono text-[9px] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {page}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-8">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Technology stack
                </p>
                <h3 className="font-display text-3xl">
                  Modern tools.
                  <br />
                  <span className="italic text-muted">Practical workflow.</span>
                </h3>
              </div>

              <div className="space-y-2">
                {product.technologies.map((technology, index) => (
                  <div
                    key={technology}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[10px] text-gold">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium">{technology}</span>
                    </div>
                    <Code2 size={15} className="text-muted" />
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-3 rounded-2xl border border-border bg-surface-secondary/50 p-4">
                <ShieldCheck size={19} className="shrink-0 text-gold" />
                <p className="text-xs leading-6 text-muted">
                  Review the licensing page before using any Veyora Studio
                  product in a commercial or client project.
                </p>
              </div>

              <Link
                to="/licensing"
                className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
              >
                Read licensing information
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space border-t border-border bg-surface-secondary/40">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Questions and answers"
              title="Before you"
              highlight="get started."
              align="center"
            />

            <div className="mt-8">
              {questions.map((item, index) => (
                <ProductAccordion
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  open={openQuestion === index}
                  onClick={() =>
                    setOpenQuestion(openQuestion === index ? -1 : index)
                  }
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-2xl border border-gold/20 bg-[#191A1E] px-6 py-12 text-center text-[#F3F0E9] sm:px-10">
            <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />

            <div className="relative mx-auto max-w-xl">
              <Sparkles className="mx-auto mb-5 text-[#C5A66A]" size={24} />

              <h2 className="font-display text-3xl sm:text-4xl">
                Have a project in mind?
              </h2>

              <p className="mt-4 text-xs leading-7 text-white/55 sm:text-sm">
                Get in touch with Veyora Studio to discuss this product or
                your next digital project.
              </p>

              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Button as={Link} to="/contact" iconRight={ArrowUpRight}>
                  Contact the studio
                </Button>
                <Button
                  as={Link}
                  to="/shop"
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  Browse more templates
                </Button>
              </div>

              {product.previewUrl && (
                <a
                  href={product.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-[10px] text-white/50 hover:text-white"
                >
                  Open live preview
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
