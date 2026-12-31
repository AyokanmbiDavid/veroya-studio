
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3, Sparkles, Package, Clock3, Search } from "lucide-react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Reveal from "../components/effects/Reveal";
import SearchInput from "../components/common/SearchInput";
import { products } from "../data/products";

const collections = [
  {
    id: "all",
    name: "All Collections",
    description: "Explore the complete Veyora design catalogue.",
    category: "All",
    icon: Layers3,
    accent: "from-amber-500/20 via-yellow-500/5 to-transparent",
  },
  {
    id: "featured",
    name: "Featured Designs",
    description: "A selection of standout digital experiences.",
    category: "Featured",
    icon: Sparkles,
    accent: "from-yellow-500/20 via-orange-500/5 to-transparent",
  },
  {
    id: "creative",
    name: "Creative Studios",
    description: "Design concepts for agencies and creative brands.",
    category: "Creative",
    icon: Package,
    accent: "from-violet-500/15 via-purple-500/5 to-transparent",
  },
  {
    id: "upcoming",
    name: "Coming Soon",
    description: "Discover what's currently in development.",
    category: "Upcoming",
    icon: Clock3,
    accent: "from-emerald-500/15 via-teal-500/5 to-transparent",
  },
];

const getProductStatus = (product) => {
  const status = String(product.status || "").toLowerCase();

  if (status.includes("coming")) return "Coming Soon";
  if (status.includes("concept")) return "Concept";
  if (status.includes("available")) return "Available";

  if (product.price === null || product.price === undefined) {
    return "Coming Soon";
  }

  return "Concept";
};

function CollectionCard({ collection, count, index, active, onClick }) {
  const Icon = collection.icon;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      onClick={onClick}
      className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
        active
          ? "border-gold bg-gold/10 shadow-lg shadow-gold/5"
          : "border-border bg-surface hover:border-gold/50"
      }`}
    >
      <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${collection.accent} opacity-70`} />

      <div className="relative">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/80 text-gold">
            <Icon size={20} />
          </div>

          <span className="rounded-full border border-border bg-surface/80 px-3 py-1 text-xs text-muted">
            {count} {count === 1 ? "design" : "designs"}
          </span>
        </div>

        <h3 className="font-display text-lg font-semibold text-foreground">
          {collection.name}
        </h3>

        <p className="mt-2 min-h-10 text-sm leading-relaxed text-muted">
          {collection.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <span className={`text-xs font-semibold ${active ? "text-gold" : "text-muted"}`}>
            {active ? "Selected collection" : "Explore collection"}
          </span>
          <ArrowUpRight size={17} className="text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </div>
      </div>
    </motion.button>
  );
}

function ProductCollectionCard({ product, index }) {
  const status = getProductStatus(product);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      className="group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-xl hover:shadow-black/5"
    >
      <Link
        to={`/shop/${product.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-surface-secondary"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-surface-secondary via-surface to-gold/10">
            <span className="font-display text-5xl font-semibold text-gold/50">
              {product.name?.charAt(0) || "V"}
            </span>
          </div>
        )}

        <span className="absolute left-4 top-4 rounded-full border border-border/70 bg-background/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
          {status}
        </span>

        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-background/80 text-foreground backdrop-blur transition-colors group-hover:bg-gold group-hover:text-black">
          <ArrowUpRight size={17} />
        </span>
      </Link>

      <div className="p-5">
        <div className="mb-2 flex items-center justify-between gap-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
            {product.category || "Digital Design"}
          </span>
          <span className="font-mono text-[10px] text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-foreground">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
          {product.description || "A carefully designed digital experience by Veyora Studio."}
        </p>

        <Link
          to={`/shop/${product.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-gold"
        >
          View details <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function Collections() {
  const [activeCollection, setActiveCollection] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCollection === "featured") {
      result = result.filter((product) => product.featured);
    }

    if (activeCollection === "creative") {
      result = result.filter((product) =>
        /studio|agency|creative/i.test(
          `${product.category || ""} ${product.name || ""} ${product.description || ""}`
        )
      );
    }

    if (activeCollection === "upcoming") {
      result = result.filter((product) => getProductStatus(product) === "Coming Soon");
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter((product) =>
        `${product.name || ""} ${product.category || ""} ${product.description || ""}`
          .toLowerCase()
          .includes(query)
      );
    }

    return result;
  }, [activeCollection, search]);

  const getCollectionCount = (id) => {
    if (id === "all") return products.length;
    if (id === "featured") return products.filter((product) => product.featured).length;
    if (id === "creative") {
      return products.filter((product) =>
        /studio|agency|creative/i.test(
          `${product.category || ""} ${product.name || ""} ${product.description || ""}`
        )
      ).length;
    }
    return products.filter((product) => getProductStatus(product) === "Coming Soon").length;
  };

  const activeName = collections.find((item) => item.id === activeCollection)?.name;

  return (
    <Container className="py-10 sm:py-14">
      <Reveal>
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
          <Layers3 size={15} />
          Curated library
        </div>

        <SectionHeading
          eyebrow="Explore Veyora"
          title="Collections"
          description="Explore thoughtfully curated digital experiences, creative concepts and upcoming website templates."
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {collections.map((collection, index) => (
          <CollectionCard
            key={collection.id}
            collection={collection}
            count={getCollectionCount(collection.id)}
            index={index}
            active={activeCollection === collection.id}
            onClick={() => setActiveCollection(collection.id)}
          />
        ))}
      </div>

      <div className="mb-6 mt-14 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Collection catalogue
          </p>
          <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            {activeName}
          </h2>
          <p className="mt-2 text-sm text-muted">
            {filteredProducts.length} {filteredProducts.length === 1 ? "design" : "designs"} found
          </p>
        </div>

        <div className="w-full sm:max-w-xs">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search collections..."
          />
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCollectionCard
              key={product.id || product.slug}
              product={product}
              index={index}
            />
          ))}
        </motion.div>
      ) : (
        <div className="rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <Search size={28} className="mx-auto text-muted" />
          <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
            No designs found
          </h3>
          <p className="mt-2 text-sm text-muted">
            Try another search or explore a different collection.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCollection("all");
            }}
            className="mt-5 text-sm font-semibold text-gold hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </Container>
  );
}
