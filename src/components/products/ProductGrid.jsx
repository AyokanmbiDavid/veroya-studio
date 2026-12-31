
import { AnimatePresence } from "framer-motion";
import { PackageSearch } from "lucide-react";
import ProductCard from "./ProductCard";

export default function ProductGrid({ products = [], onPreview }) {
  if (!products.length) {
    return (
      <div className="grid min-h-64 place-items-center rounded-2xl border border-dashed border-border bg-surface-secondary/40 px-5 text-center">
        <div>
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-surface-tertiary text-muted">
            <PackageSearch size={21} />
          </div>
          <h3 className="font-display text-xl">Nothing found</h3>
          <p className="mt-2 text-xs text-muted">
            Try another search or choose a different category.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <AnimatePresence mode="popLayout">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPreview={onPreview}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
