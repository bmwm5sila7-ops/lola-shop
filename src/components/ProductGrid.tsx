import { SearchX } from 'lucide-react';
import { Product } from '../types/product';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  products: Product[];
  favoriteIds: string[];
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  onResetFilters: () => void;
}

export function ProductGrid({
  products,
  favoriteIds,
  onToggleFavorite,
  onQuickAdd,
  onOpenDetails,
  onResetFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E7E0DA] bg-white px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E6E8] text-[#9E5363]">
          <SearchX className="h-5 w-5" />
        </div>
        <h3 className="font-display mt-4 text-2xl font-semibold text-[#141212]">
          Qidiruv bo‘yicha mahsulot topilmadi
        </h3>
        <p className="mt-2 max-w-md text-sm text-[#57514E]">
          Kiritilgan so‘z yoki tanlangan filtrlar bo‘yicha mos kiyimlar topilmadi. Barcha
          modellarni ko‘rish uchun filtrlarni tozalang.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#141212] px-5 py-2.5 text-sm font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363]"
        >
          Filtrlarni tozalash
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
          onQuickAdd={onQuickAdd}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </div>
  );
}
