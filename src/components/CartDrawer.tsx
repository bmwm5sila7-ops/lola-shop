import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Info, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatUZS } from '../data/products';
import { CartItem } from '../types/product';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onBrowseCatalog: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseCatalog,
}: CartDrawerProps) {
  const [showDemoCheckoutNotice, setShowDemoCheckoutNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowDemoCheckoutNotice(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Xarid savati"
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
                <h2 className="font-display text-2xl font-semibold text-[#141212]">Savat</h2>
                <p className="tabular-nums text-xs text-[#57514E]">
                  {totalItems} ta mahsulot tanlangan
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Savatni yopish"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-[#141212] transition-colors hover:bg-[#F3EEE9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5E6E8] text-[#9E5363]">
                    <ShoppingBag className="h-7 w-7" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-semibold text-[#141212]">
                    Savatingiz hozircha bo‘sh
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#57514E]">
                    Yangi kolleksiyadagi o‘zingizga yoqqan liboslarni savatga qo‘shib, umumiy
                    qiymatni hisoblang.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseCatalog();
                    }}
                    className="mt-6 inline-flex min-h-[44px] items-center rounded-lg bg-[#141212] px-6 py-2.5 text-sm font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363]"
                  >
                    Kolleksiyani ko‘rish
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex gap-3.5 rounded-xl border border-[#E7E0DA] bg-white p-3"
                    >
                      <div className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F3EEE9]">
                        <ProductVisual
                          image={item.image}
                          atelierType={item.atelierType}
                          alt={item.name}
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold leading-snug text-[#141212]">
                              {item.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#57514E]">
                              O‘lcham: <span className="font-medium text-[#141212]">{item.size}</span>
                              {' · '}
                              {item.colorName}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`${item.name} ni o‘chirish`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#7A726D] transition-colors hover:bg-[#F5E6E8] hover:text-[#9E5363]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-[#E7E0DA] bg-[#FAF8F6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label="Sonini kamaytirish"
                              className="flex h-8 w-8 items-center justify-center text-[#141212] hover:bg-[#F3EEE9]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="tabular-nums min-w-[26px] text-center text-xs font-semibold text-[#141212]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label="Sonini oshirish"
                              className="flex h-8 w-8 items-center justify-center text-[#141212] hover:bg-[#F3EEE9]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="tabular-nums text-sm font-semibold text-[#141212]">
                            {formatUZS(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#E7E0DA] bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#57514E]">Umumiy summa</span>
                  <span className="tabular-nums text-lg font-semibold text-[#141212]">
                    {formatUZS(totalPrice)}
                  </span>
                </div>

                {showDemoCheckoutNotice && (
                  <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#9E5363]/35 bg-[#F5E6E8]/70 p-3 text-xs leading-relaxed text-[#5D2733]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5363]" />
                    <p>
                      <strong className="font-semibold">Frontend demo rejimi:</strong> Haqiqiy
                      buyurtma yuborish, onlayn to‘lov va ombor tizimi hozircha ulanmagan. Savat
                      ma’lumotlari brauzeringizda saqlanadi.
                    </p>
                  </div>
                )}

                <div className="mt-4 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setShowDemoCheckoutNotice(true)}
                    className="flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#141212] px-4 py-3 text-sm font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363]"
                  >
                    Buyurtma tafsilotini tekshirish (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="flex min-h-[40px] w-full items-center justify-center rounded-lg text-xs font-medium text-[#57514E] transition-colors hover:bg-[#F3EEE9] hover:text-[#141212]"
                  >
                    Savatni tozalash
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
