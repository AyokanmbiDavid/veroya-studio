
import { SlidersHorizontal } from "lucide-react";
import SearchInput from "../common/SearchInput";
import SortDropdown from "../common/SortDropdown";

export default function ProductFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories = [],
  sort,
  onSortChange,
  sortOptions = [],
  resultCount = 0,
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-3 sm:p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="min-w-0 flex-1">
          <SearchInput
            value={search}
            onChange={onSearchChange}
            placeholder="Search templates..."
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 text-muted">
            <SlidersHorizontal size={14} />
            <span className="text-[10px] font-medium uppercase tracking-wider">
              Filter
            </span>
          </div>

          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            aria-label="Filter by category"
            className="min-h-10 max-w-full rounded-xl border border-border bg-background px-3 text-xs text-foreground outline-none transition focus:border-gold"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All categories" : item}
              </option>
            ))}
          </select>

          <SortDropdown
            value={sort}
            onChange={onSortChange}
            options={sortOptions}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <span className="text-[10px] text-muted">
          Showing {resultCount} {resultCount === 1 ? "template" : "templates"}
        </span>
        <span className="text-[9px] uppercase tracking-[0.16em] text-muted">
          Veyora collection
        </span>
      </div>
    </div>
  );
}
