import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatUZS } from '../data/products';
import { Product } from '../types/product';
import { ProductVisual } from './ProductVisual';

interface FavoritesProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveFavorite: (productId: string) => void;
  onOpenDetails: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function Favorites({
  isOpen,
  products,
  onClose,
  onRemoveFavorite,
  onOpenDetails,
  onQuickAdd,
}: FavoritesProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sevimli mahsulotlar"
          className="fixed inset-0 z-50 flex justify-end bg-[#141212]/45 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-md flex-col border-l border-[#E7E0DA] bg-[#FAF8F6] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E7E0DA] bg-white px-5 py-4">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#141212]">Sevimlilar</h2>
                <p className="tabular-nums text-xs text-[#57514E]">
                  {products.length} ta saqlangan model
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Sevimlilarni yopish"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#141212] transition-colors hover:bg-[#F3EEE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {products.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5E6E8] text-[#9E5363]">
                    <Heart className="h-7 w-7" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#141212]">
                    Sevimlilar ro‘yxati bo‘sh
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#57514E]">
                    Yoqqan kiyim kartasidagi yurak belgisini bosing — ular shu yerda saqlanib
                    qoladi.
                  </p>
                </div>
              ) : (
                <ul className="space-y-3.5">
                  {products.map((product) => (
                    <li
                      key={product.id}
                      className="flex gap-3.5 rounded-xl border border-[#E7E0DA] bg-white p-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenDetails(product);
                        }}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F3EEE9]"
                      >
                        <ProductVisual
                          image={product.image}
                          atelierType={product.atelierType}
                          alt={product.name}
                        />
                      </button>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[11px] text-[#57514E] uppercase">
                              {product.categoryLabel}
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                onClose();
                                onOpenDetails(product);
                              }}
                              className="mt-0.5 text-left text-sm font-semibold text-[#141212] hover:text-[#9E5363]"
                            >
                              {product.name}
                            </button>
                            <p className="tabular-nums mt-1 text-xs font-medium text-[#141212]">
                              {formatUZS(product.price)}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveFavorite(product.id)}
                            aria-label={`${product.name} ni sevimlilardan olib tashlash`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#7A726D] transition-colors hover:bg-[#F5E6E8] hover:text-[#9E5363]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onQuickAdd(product)}
                            className="inline-flex min-h-[36px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#141212] px-3 text-xs font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363]"
                          >
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Savatga qo‘shish</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
