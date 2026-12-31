
import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Clock3, Search } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import { articles, articleCategories } from "../data/articles";

function ArticleCard({ article, index }) {
  return (
    <Reveal delay={index * 0.06}>
      <article className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-gold/40">
        <div
          className={`relative flex aspect-[1.55/1] items-center justify-center overflow-hidden bg-gradient-to-br ${article.gradient}`}
        >
          <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gold/10 blur-[60px]" />

          <span className="relative font-display text-8xl tracking-[-0.08em] text-gold/80 transition duration-500 group-hover:scale-110">
            {article.initials}
          </span>

          <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/20 px-3 py-1.5 text-[9px] uppercase tracking-widest text-white/70">
            {article.category}
          </span>

          {article.featured && (
            <span className="absolute bottom-4 right-4 rounded-full bg-gold px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-[#17191D]">
              Featured
            </span>
          )}
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3 text-[10px] text-muted">
            <span>{article.date}</span>
            <span className="h-1 w-1 rounded-full bg-gold" />
            <span className="inline-flex items-center gap-1">
              <Clock3 size={12} />
              {article.readTime}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl leading-snug transition group-hover:text-gold sm:text-2xl">
            {article.title}
          </h3>

          <p className="mt-3 text-xs leading-7 text-muted">
            {article.excerpt}
          </p>

          <div className="mt-6 border-t border-border pt-4">
            <Link
              to={`/journal/${article.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-gold transition hover:gap-3"
            >
              Read article
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function Journal() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        category === "All" || article.category === category;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const featuredArticle = articles.find((article) => article.featured);

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-widest text-gold">
              Veyora Journal
            </span>

            <h1 className="mt-7 max-w-4xl font-display text-5xl leading-[1.1] tracking-[-0.05em] sm:text-6xl lg:text-7xl">
              Ideas, insights
              <br />
              and <span className="gold-text italic">perspectives.</span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-8 text-muted">
              Thoughts on design, development, digital experiences and the
              details that make creative work meaningful.
            </p>
          </Reveal>
        </Container>
      </section>

      {featuredArticle && (
        <section className="section-space pb-0">
          <Container>
            <Reveal>
              <Link
                to={`/journal/${featuredArticle.slug}`}
                className="group grid overflow-hidden rounded-2xl border border-border bg-surface transition hover:border-gold/40 lg:grid-cols-2"
              >
                <div
                  className={`relative flex min-h-64 items-center justify-center overflow-hidden bg-gradient-to-br ${featuredArticle.gradient}`}
                >
                  <div className="absolute inset-0 bg-tech-grid opacity-40" />
                  <span className="relative font-display text-9xl text-gold/80">
                    {featuredArticle.initials}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-10">
                  <span className="text-[10px] uppercase tracking-widest text-gold">
                    Featured article
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl">
                    {featuredArticle.title}
                  </h2>
                  <p className="mt-4 text-xs leading-7 text-muted">
                    {featuredArticle.excerpt}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-gold">
                    Explore article
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            </Reveal>
          </Container>
        </section>
      )}

      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow="The journal"
            title="Latest"
            highlight="articles."
            description="Explore ideas and practical perspectives from the studio."
          />

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {articleCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={`rounded-full border px-4 py-2 text-[10px] transition ${
                    category === item
                      ? "border-gold bg-gold text-[#17191D]"
                      : "border-border bg-surface text-muted hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search articles..."
                aria-label="Search articles"
                className="w-full rounded-full border border-border bg-surface py-3 pl-10 pr-4 text-xs outline-none transition focus:border-gold"
              />
            </div>
          </div>

          {filteredArticles.length > 0 ? (
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-border bg-surface-secondary/50 px-5 py-14 text-center">
              <Search className="mx-auto mb-4 text-muted" size={25} />
              <h3 className="font-display text-xl">No articles found</h3>
              <p className="mt-2 text-xs text-muted">
                Try another search or choose a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-5 text-xs font-semibold text-gold hover:text-gold-light"
              >
                Clear filters
              </button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
