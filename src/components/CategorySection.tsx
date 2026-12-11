import { CATEGORIES } from '../data/products';
import { ProductCategory } from '../types/product';

interface CategorySectionProps {
  activeCategory: ProductCategory;
  counts: Record<ProductCategory, number>;
  onSelectCategory: (category: ProductCategory) => void;
}

export function CategorySection({
  activeCategory,
  counts,
  onSelectCategory,
}: CategorySectionProps) {
  return (
    <section
      aria-label="Kategoriyalar bo‘yicha tanlash"
      className="border-b border-[#E7E0DA] bg-white py-8 sm:py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#9E5363] uppercase">
              Kategoriyalar
            </p>
            <h2 className="font-display mt-1 text-2xl font-semibold text-[#141212] sm:text-3xl">
              Har bir uslub uchun alohida bo‘lim
            </h2>
          </div>
          <p className="text-xs text-[#57514E]">
            Kerakli turkumni tanlab kolleksiyani saralang
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`group flex min-h-[72px] flex-col justify-between rounded-xl border p-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] ${
                  isActive
                    ? 'border-[#141212] bg-[#141212] text-[#FAF8F6]'
                    : 'border-[#E7E0DA] bg-[#FAF8F6] text-[#141212] hover:border-[#9E5363]/50 hover:bg-[#F5E6E8]/40'
                }`}
              >
                <span className="line-clamp-2 text-xs font-semibold leading-snug">
                  {category.shortLabel}
                </span>
                <span
                  className={`tabular-nums text-[11px] ${
                    isActive ? 'text-[#F5E6E8]' : 'text-[#57514E]'
                  }`}
                >
                  {counts[category.id] ?? 0} ta model
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
