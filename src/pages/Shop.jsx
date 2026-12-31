
import { useMemo, useState } from "react";
import { ArrowUpRight, Layers3, Sparkles } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";
import Reveal from "../components/effects/Reveal";
import ProductGrid from "../components/products/ProductGrid";
import ProductFilters from "../components/products/ProductFilters";
import ProductPreview from "../components/products/ProductPreview";
import {
  products,
  productCategories,
  productSortOptions,
} from "../data/products";

export default function Shop() {
  const outletContext = useOutletContext() || {};
  const [localSearch, setLocalSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [previewProduct, setPreviewProduct] = useState(null);

  const search = localSearch || outletContext.searchQuery || "";

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = products.filter((product) => {
      const matchesSearch =
        !query ||
        [
          product.name,
          product.category,
          product.type,
          product.description,
          ...product.technologies,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    return [...result].sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name);
      if (sort === "name-desc") return b.name.localeCompare(a.name);
      if (sort === "newest") return Number(b.isNew) - Number(a.isNew);

      return Number(b.featured) - Number(a.featured);
    });
  }, [search, category, sort]);

  const clearFilters = () => {
    setLocalSearch("");
    setCategory("All");
    setSort("featured");
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-border py-16 sm:py-20">
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />
        <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-gold/10 blur-[110px]" />

        <Container className="relative">
          <Reveal>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-2 text-[10px] uppercase tracking-[0.17em] text-gold">
              <Layers3 size={13} />
              The Veyora collection
            </div>

            <h1 className="max-w-3xl font-display text-4xl leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Digital foundations
              <br />
              <span className="gold-text italic">for ambitious ideas.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-muted">
              Explore original website templates and creative digital concepts
              designed with developers and modern businesses in mind.
            </p>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button as={Link} to="/shop/aurel" iconRight={ArrowUpRight}>
                Explore AUREL
              </Button>
              <span className="flex items-center gap-2 text-[10px] text-muted">
                <Sparkles size={13} className="text-gold" />
                Original concepts from Veyora Studio
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Browse the collection"
              title="Find your"
              highlight="next foundation."
              description="Explore the current releases and concepts from our studio."
            />

            <span className="text-[10px] text-muted">
              {products.length.toString().padStart(2, "0")} catalogue entries
            </span>
          </div>

          <div className="mb-6">
            <ProductFilters
              search={search}
              onSearchChange={(value) => setLocalSearch(value)}
              category={category}
              onCategoryChange={setCategory}
              categories={productCategories}
              sort={sort}
              onSortChange={setSort}
              sortOptions={productSortOptions}
              resultCount={filteredProducts.length}
            />
          </div>

          <div className="mb-5 flex items-center justify-between">
            <p className="text-xs font-medium">
              {category === "All" ? "All templates" : category}
            </p>

            {(search || category !== "All" || sort !== "featured") && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-[10px] font-medium text-gold transition hover:text-gold-light"
              >
                Reset filters
              </button>
            )}
          </div>

          <ProductGrid
            products={filteredProducts}
            onPreview={setPreviewProduct}
          />

          <div className="mt-12 rounded-2xl border border-border bg-surface-secondary/50 p-5 text-center sm:p-8">
            <p className="font-display text-xl">Something specific in mind?</p>
            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-muted">
              Tell us what you are building. We would love to hear about your
              next digital project.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold hover:text-gold-light"
            >
              Contact the studio
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Container>
      </section>

      <ProductPreview
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
      />
    </>
  );
}
