import { RefObject } from 'react';
import { RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { ProductCategory, SortOption } from '../types/product';

interface SearchAndFiltersProps {
  searchInputRef: RefObject<HTMLInputElement | null>;
  searchQuery: string;
  activeCategory: ProductCategory;
  sortBy: SortOption;
  onlyNew: boolean;
  onlyDiscount: boolean;
  resultCount: number;
  hasActiveFilters: boolean;
  onSearchChange: (val: string) => void;
  onCategoryChange: (cat: ProductCategory) => void;
  onSortChange: (sort: SortOption) => void;
  onToggleOnlyNew: () => void;
  onToggleOnlyDiscount: () => void;
  onResetFilters: () => void;
}

export function SearchAndFilters({
  searchInputRef,
  searchQuery,
  activeCategory,
  sortBy,
  onlyNew,
  onlyDiscount,
  resultCount,
  hasActiveFilters,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onToggleOnlyNew,
  onToggleOnlyDiscount,
  onResetFilters,
}: SearchAndFiltersProps) {
  return (
    <div className="mb-8 rounded-2xl border border-[#E7E0DA] bg-white p-4 sm:p-5">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-5">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57514E]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Mahsulot nomi bo‘yicha qidirish..."
            aria-label="Mahsulot nomi bo‘yicha qidirish"
            className="h-11 w-full rounded-lg border border-[#E7E0DA] bg-[#FAF8F6] pr-10 pl-10 text-sm text-[#141212] placeholder:text-[#7A726D] focus:border-[#141212] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Qidiruvni tozalash"
              className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#57514E] hover:bg-[#F3EEE9] hover:text-[#141212]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="md:col-span-3">
          <label htmlFor="category-select" className="sr-only">
            Kategoriya bo‘yicha filtrlash
          </label>
          <select
            id="category-select"
            value={activeCategory}
            onChange={(e) => onCategoryChange(e.target.value as ProductCategory)}
            className="h-11 w-full rounded-lg border border-[#E7E0DA] bg-[#FAF8F6] px-3 text-sm text-[#141212] focus:border-[#141212] focus:bg-white focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-4">
          <label htmlFor="sort-select" className="sr-only">
            Saralash
          </label>
          <div className="relative">
            <SlidersHorizontal
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#57514E]"
              aria-hidden="true"
            />
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="h-11 w-full rounded-lg border border-[#E7E0DA] bg-[#FAF8F6] pr-3 pl-10 text-sm text-[#141212] focus:border-[#141212] focus:bg-white focus:outline-none"
            >
              <option value="featured">Saralash: Tavsiya etilgan</option>
              <option value="newest">Eng yangi mahsulotlar</option>
              <option value="price-asc">Narx: arzondan qimmatga</option>
              <option value="price-desc">Narx: qimmatdan arzonga</option>
              <option value="discount">Chegirma foizi bo‘yicha</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E0DA]/70 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleOnlyNew}
            aria-pressed={onlyNew}
            className={`inline-flex min-h-[38px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              onlyNew
                ? 'border-[#141212] bg-[#141212] text-[#FAF8F6]'
                : 'border-[#E7E0DA] bg-[#FAF8F6] text-[#141212] hover:bg-[#F3EEE9]'
            }`}
          >
            Eng yangi mahsulotlar
          </button>

          <button
            type="button"
            onClick={onToggleOnlyDiscount}
            aria-pressed={onlyDiscount}
            className={`inline-flex min-h-[38px] items-center rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              onlyDiscount
                ? 'border-[#9E5363] bg-[#9E5363] text-white'
                : 'border-[#E7E0DA] bg-[#FAF8F6] text-[#141212] hover:bg-[#F5E6E8]/60'
            }`}
          >
            Chegirmadagi mahsulotlar
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-[#9E5363] transition-colors hover:bg-[#F5E6E8]/60 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Filtrlarni tozalash</span>
            </button>
          )}
        </div>

        <p className="tabular-nums text-xs font-medium text-[#57514E]">
          Topildi: <span className="text-[#141212]">{resultCount}</span> ta mahsulot
        </p>
      </div>
    </div>
  );
}
