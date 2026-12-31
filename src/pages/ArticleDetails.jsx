
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import Container from "../components/common/Container";
import Reveal from "../components/effects/Reveal";
import Button from "../components/common/Button";
import { articles } from "../data/articles";

export default function ArticleDetails() {
  const { slug } = useParams();
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <section className="section-space">
        <Container>
          <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-8 text-center">
            <p className="text-[10px] uppercase tracking-widest text-gold">
              Article unavailable
            </p>
            <h1 className="mt-4 font-display text-3xl">
              We couldn't find that article.
            </h1>
            <p className="mt-3 text-sm leading-7 text-muted">
              The article may have moved or the address may be incorrect.
            </p>
            <Button as={Link} to="/journal" className="mt-7">
              <ArrowLeft size={15} />
              Back to journal
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const currentIndex = articles.findIndex((item) => item.slug === slug);
  const nextArticle = articles[(currentIndex + 1) % articles.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-14 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />

        <Container className="relative">
          <Reveal>
            <Link
              to="/journal"
              className="inline-flex items-center gap-2 text-xs text-muted transition hover:text-gold"
            >
              <ArrowLeft size={14} />
              Back to journal
            </Link>

            <div className="mt-10 max-w-4xl">
              <span className="rounded-full border border-gold/25 bg-gold/5 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gold">
                {article.category}
              </span>

              <h1 className="mt-7 font-display text-4xl leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                {article.title}
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-8 text-muted">
                {article.excerpt}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-border pt-5 text-[10px] text-muted">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={13} />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={13} />
                  {article.readTime}
                </span>
                <span>By {article.author}</span>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div
            className={`relative mx-auto flex aspect-[16/7] max-w-5xl items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${article.gradient}`}
          >
            <div className="absolute inset-0 bg-tech-grid opacity-40" />
            <span className="relative font-display text-9xl text-gold/80 sm:text-[12rem]">
              {article.initials}
            </span>
            <span className="absolute bottom-5 left-5 text-[9px] uppercase tracking-[0.2em] text-white/50">
              VEYORA STUDIO / JOURNAL
            </span>
          </div>

          <article className="mx-auto mt-12 max-w-3xl">
            {article.content.map((section, index) => (
              <Reveal key={section.heading} delay={index * 0.05}>
                <section className="mb-10">
                  <h2 className="font-display text-2xl sm:text-3xl">
                    {section.heading}
                  </h2>

                  <div className="mt-5 space-y-5">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p
                        key={`${section.heading}-${paragraphIndex}`}
                        className="text-sm leading-8 text-muted"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}

            <div className="mt-12 border-t border-border pt-8">
              <p className="text-[10px] uppercase tracking-widest text-gold">
                Continue exploring
              </p>
              <Link
                to={`/journal/${nextArticle.slug}`}
                className="group mt-4 flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition hover:border-gold/40"
              >
                <div>
                  <p className="text-[10px] text-muted">Next article</p>
                  <h3 className="mt-2 font-display text-lg sm:text-xl">
                    {nextArticle.title}
                  </h3>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-[#17191D]">
                  <ArrowRight size={17} />
                </span>
              </Link>
            </div>
          </article>
        </Container>
      </section>

      <section className="pb-20">
        <Container>
          <div className="rounded-2xl border border-border bg-surface-secondary/50 p-6 text-center sm:p-9">
            <h2 className="font-display text-2xl">
              Explore more from Veyora
            </h2>
            <p className="mt-3 text-xs text-muted">
              Discover more ideas and creative explorations in our journal.
            </p>
            <Link
              to="/journal"
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
            >
              Browse all articles
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
