
import { ArrowUpRight, Eye, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function ProductCard({ product, onPreview }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-2xl border border-border bg-surface transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft"
    >
      <div
        className={`relative flex aspect-[1.25/1] items-center justify-center overflow-hidden bg-gradient-to-br ${product.gradient}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-40" />
        <div
          className="absolute -right-12 -top-12 h-48 w-48 rounded-full opacity-20 blur-[70px]"
          style={{ backgroundColor: product.accent }}
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product.featured && (
            <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[9px] uppercase tracking-wider text-white/80 backdrop-blur">
              Featured
            </span>
          )}
          {product.isNew && (
            <span className="rounded-full bg-[#C5A66A] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#17191D]">
              New
            </span>
          )}
        </div>

        <span
          className="relative font-display text-7xl tracking-[-0.08em] transition duration-500 group-hover:scale-110 sm:text-8xl"
          style={{ color: product.accent }}
        >
          {product.initials}
        </span>

        <div className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[0.18em] text-white/50">
          {product.type}
        </div>

        <button
          type="button"
          onClick={() => onPreview?.(product)}
          aria-label={`Preview ${product.name}`}
          className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-xl border border-white/20 bg-black/25 text-white backdrop-blur transition hover:bg-white hover:text-black"
        >
          <Eye size={15} />
        </button>
      </div>

      <div className="p-4 sm:p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[9px] uppercase tracking-[0.15em] text-gold">
              {product.category}
            </p>
            <h3 className="mt-1 font-display text-xl">{product.name}</h3>
          </div>

          <Sparkles size={15} className="mt-1 shrink-0 text-gold/70" />
        </div>

        <p className="line-clamp-2 min-h-10 text-xs leading-5 text-muted">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <span className="text-[10px] font-medium text-muted">
            {product.status}
          </span>

          <Link
            to={`/shop/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-gold transition hover:gap-2.5"
          >
            View details
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
