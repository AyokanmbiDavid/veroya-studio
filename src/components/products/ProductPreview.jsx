
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  ExternalLink,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductPreview({ product, onClose }) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="product-preview"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-6"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose?.();
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.98 }}
          transition={{ duration: 0.22 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-preview-title"
          className="relative my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-xl border border-white/15 bg-black/30 text-white backdrop-blur transition hover:bg-white hover:text-black"
          >
            <X size={16} />
          </button>

          <div
            className={`relative flex min-h-[220px] items-center justify-center overflow-hidden bg-gradient-to-br ${product.gradient} sm:min-h-[280px]`}
          >
            <div className="absolute inset-0 bg-tech-grid opacity-40" />
            <span
              className="relative font-display text-8xl tracking-[-0.08em] sm:text-9xl"
              style={{ color: product.accent }}
            >
              {product.initials}
            </span>
            <span className="absolute bottom-4 left-5 text-[9px] uppercase tracking-[0.2em] text-white/50">
              VEYORA STUDIO / PRODUCT PREVIEW
            </span>
          </div>

          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold">
                  {product.category}
                </p>
                <h2
                  id="product-preview-title"
                  className="mt-2 font-display text-3xl sm:text-4xl"
                >
                  {product.name}
                </h2>
                <p className="mt-1 text-xs text-muted">{product.type}</p>
              </div>

              <span className="rounded-full border border-border px-3 py-1.5 text-[10px] text-muted">
                {product.status}
              </span>
            </div>

            <p className="mt-5 text-sm leading-7 text-muted">
              {product.longDescription}
            </p>

            <div className="mt-6">
              <h3 className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em]">
                Included features
              </h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {product.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-xl bg-surface-secondary px-3 py-2.5 text-xs text-muted"
                  >
                    <Check size={13} className="shrink-0 text-gold" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {product.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-border px-3 py-1.5 text-[10px] text-muted"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-border pt-5">
              <Link
                to={`/shop/${product.slug}`}
                onClick={onClose}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gold px-5 text-xs font-semibold text-[#17191D] transition hover:bg-gold-light"
              >
                View full details
                <ArrowUpRight size={15} />
              </Link>

              {product.previewUrl && (
                <a
                  href={product.previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-xs font-medium transition hover:border-gold hover:text-gold"
                >
                  <Code2 size={14} />
                  Live preview
                  <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
