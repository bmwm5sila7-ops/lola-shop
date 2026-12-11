import { motion } from 'motion/react';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { formatUZS } from '../data/products';
import { Product } from '../types/product';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
  onQuickAdd,
  onOpenDetails,
}: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E0DA] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-18px_rgba(20,18,18,0.22)]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F3EEE9]">
        <button
          type="button"
          onClick={() => onOpenDetails(product)}
          aria-label={`${product.name} — batafsil ko‘rish`}
          className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212]"
        >
          <ProductVisual
            image={product.image}
            atelierType={product.atelierType}
            alt={product.name}
            className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </button>

        {product.discountPercent ? (
          <span className="tabular-nums pointer-events-none absolute top-3 left-3 bg-[#9E5363] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white">
            -{product.discountPercent}%
          </span>
        ) : product.isNew ? (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#141212]/90 px-2.5 py-1 text-[11px] font-medium tracking-wider text-[#FAF8F6] uppercase">
            Yangi
          </span>
        ) : null}

        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => onToggleFavorite(product.id)}
          aria-label={isFavorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
          aria-pressed={isFavorite}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#141212] shadow-sm backdrop-blur-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212]"
        >
          <Heart
            className={`h-4 w-4 transition-transform duration-200 ${
              isFavorite ? 'scale-110 fill-[#9E5363] text-[#9E5363]' : 'text-[#141212]'
            }`}
          />
        </motion.button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-4">
        <div>
          <p className="text-[11px] font-medium tracking-wider text-[#57514E] uppercase">
            {product.categoryLabel}
          </p>

          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="mt-1.5 block text-left text-[15px] font-semibold leading-snug text-[#141212] transition-colors hover:text-[#9E5363] sm:text-base"
          >
            {product.name}
          </button>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="tabular-nums text-[15px] font-semibold text-[#141212]">
              {formatUZS(product.price)}
            </span>
            {product.oldPrice && (
              <span className="tabular-nums text-xs text-[#7A726D] line-through">
                {formatUZS(product.oldPrice)}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-[#E7E0DA]/60">
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#141212] px-3 py-2 text-xs font-medium text-[#FAF8F6] transition-colors duration-200 hover:bg-[#9E5363] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] whitespace-nowrap"
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Savatga qo‘shish</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            aria-label={`${product.name} haqida batafsil`}
            className="flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-[#E7E0DA] bg-[#FAF8F6] px-3 py-2 text-xs font-medium text-[#141212] transition-colors hover:border-[#141212] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5 sm:hidden" />
            <span className="hidden sm:inline">Batafsil</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}
