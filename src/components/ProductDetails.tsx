import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatUZS } from '../data/products';
import { GarmentSize, Product } from '../types/product';
import { ProductVisual } from './ProductVisual';

interface ProductDetailsProps {
  product: Product | null;
  similarProducts: Product[];
  isFavorite: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (productId: string) => void;
  onAddToCart: (params: {
    product: Product;
    size: GarmentSize;
    colorName: string;
    colorHex: string;
    quantity: number;
  }) => void;
}

export function ProductDetails({
  product,
  similarProducts,
  isFavorite,
  onClose,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
}: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<GarmentSize | null>(null);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.requiresSizeSelection ? null : product.sizes[0] ?? 'Universal');
    setSelectedColorIdx(0);
    setQuantity(1);
    setSizeError(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];

  const handleAdd = () => {
    if (product.requiresSizeSelection && !selectedSize) {
      setSizeError(true);
      return;
    }

    onAddToCart({
      product,
      size: selectedSize ?? product.sizes[0] ?? 'Universal',
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      quantity,
    });
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#141212]/55 p-3 backdrop-blur-xs sm:p-6"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative my-auto max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E7E0DA] bg-[#FAF8F6] shadow-2xl"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Yopish"
            className="sticky top-3 right-3 z-20 float-right m-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E0DA] bg-white text-[#141212] shadow-sm transition-colors hover:bg-[#F3EEE9]"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-6 p-4 sm:p-6 md:grid-cols-12 md:gap-8 md:p-8">
            <div className="md:col-span-6">
              <div className="relative aspect-[3/4] overflow-hidden rounded-xl border border-[#E7E0DA] bg-[#F3EEE9]">
                <ProductVisual
                  image={product.image}
                  atelierType={product.atelierType}
                  alt={product.name}
                  priority
                />
                {product.discountPercent && (
                  <span className="tabular-nums absolute top-3 left-3 bg-[#9E5363] px-2.5 py-1 text-xs font-semibold text-white">
                    -{product.discountPercent}%
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-6">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#57514E]">
                  <span className="font-medium tracking-wider uppercase">{product.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{product.viewsLabel}</span>
                </div>

                <h2
                  id="product-details-title"
                  className="font-display mt-2 text-2xl font-semibold text-[#141212] sm:text-3xl"
                >
                  {product.name}
                </h2>

                <div className="mt-3 flex items-baseline gap-3">
                  <span className="tabular-nums text-xl font-semibold text-[#141212] sm:text-2xl">
                    {formatUZS(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="tabular-nums text-sm text-[#7A726D] line-through">
                      {formatUZS(product.oldPrice)}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#57514E]">{product.description}</p>
                <p className="mt-2 text-xs text-[#7A726D]">{product.fabricNote}</p>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#141212]">Rang tanlash</span>
                    <span className="text-[#57514E]">{activeColor.name}</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                    {product.colors.map((color, idx) => {
                      const isSelected = idx === selectedColorIdx;
                      return (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColorIdx(idx)}
                          aria-label={`Rang: ${color.name}`}
                          aria-pressed={isSelected}
                          className={`flex h-9 items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-all ${
                            isSelected
                              ? 'border-[#141212] bg-white text-[#141212] shadow-xs'
                              : 'border-[#E7E0DA] bg-[#FAF8F6] text-[#57514E] hover:border-[#141212]/40'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          <span>{color.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#141212]">O‘lcham</span>
                    <span className="text-[#57514E]">
                      {selectedSize ? `Tanlangan: ${selectedSize}` : 'O‘lcham tanlanmagan'}
                    </span>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.sizes.map((size) => {
                      const isSelected = selectedSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          aria-pressed={isSelected}
                          className={`min-h-[42px] min-w-[48px] rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'border-[#141212] bg-[#141212] text-[#FAF8F6]'
                              : 'border-[#E7E0DA] bg-white text-[#141212] hover:border-[#141212]'
                          }`}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>

                  {sizeError && (
                    <div
                      role="alert"
                      className="mt-2.5 flex items-center gap-2 rounded-lg border border-[#9E5363]/40 bg-[#F5E6E8]/70 px-3 py-2 text-xs font-medium text-[#7D3545]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>Iltimos, savatga qo‘shishdan oldin kiyim o‘lchamini tanlang.</span>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <span className="text-xs font-semibold text-[#141212]">Soni</span>
                  <div className="inline-flex items-center rounded-lg border border-[#E7E0DA] bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Sonini kamaytirish"
                      className="flex h-10 w-10 items-center justify-center text-[#141212] hover:bg-[#F3EEE9]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="tabular-nums min-w-[36px] text-center text-sm font-semibold text-[#141212]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="Sonini oshirish"
                      className="flex h-10 w-10 items-center justify-center text-[#141212] hover:bg-[#F3EEE9]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-[#E7E0DA] pt-5">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#141212] px-5 py-3 text-sm font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Savatga qo‘shish</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleFavorite(product.id)}
                  aria-label={isFavorite ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo‘shish'}
                  aria-pressed={isFavorite}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#E7E0DA] bg-white text-[#141212] transition-colors hover:border-[#141212]"
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isFavorite ? 'fill-[#9E5363] text-[#9E5363]' : 'text-[#141212]'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {similarProducts.length > 0 && (
            <div className="border-t border-[#E7E0DA] bg-white px-4 py-6 sm:px-8">
              <h3 className="font-display text-xl font-semibold text-[#141212]">
                O‘xshash mahsulotlar
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {similarProducts.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#E7E0DA] bg-[#FAF8F6] text-left transition-colors hover:border-[#141212]"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3EEE9]">
                      <ProductVisual
                        image={item.image}
                        atelierType={item.atelierType}
                        alt={item.name}
                        className="transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="line-clamp-1 text-xs font-semibold text-[#141212]">
                        {item.name}
                      </p>
                      <p className="tabular-nums mt-1 text-xs text-[#57514E]">
                        {formatUZS(item.price)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
