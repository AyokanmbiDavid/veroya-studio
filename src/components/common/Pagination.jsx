
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

function getPages(currentPage, totalPages) {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "right", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "left",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "right",
    totalPages,
  ];
}

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
}) {
  if (totalPages <= 1) return null;

  const pages = getPages(currentPage, totalPages);

  const buttonClass =
    "flex h-9 min-w-9 items-center justify-center rounded-xl border text-xs font-semibold transition-all";

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-center gap-1.5"
    >
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        aria-label="Previous page"
        className={`${buttonClass} border-border bg-surface text-muted hover:border-gold/40 hover:text-gold disabled:pointer-events-none disabled:opacity-30`}
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((page, index) =>
        typeof page === "number" ? (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange?.(page)}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`${buttonClass} ${
              currentPage === page
                ? "border-gold bg-gold text-[#171717]"
                : "border-border bg-surface text-muted hover:border-gold/40 hover:text-gold"
            }`}
          >
            {page}
          </button>
        ) : (
          <span
            key={`${page}-${index}`}
            className="flex h-9 w-6 items-center justify-center text-muted"
          >
            <MoreHorizontal size={15} />
          </span>
        )
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        aria-label="Next page"
        className={`${buttonClass} border-border bg-surface text-muted hover:border-gold/40 hover:text-gold disabled:pointer-events-none disabled:opacity-30`}
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
