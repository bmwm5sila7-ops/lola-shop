/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutAndBenefits } from './components/AboutAndBenefits';
import { CartDrawer } from './components/CartDrawer';
import { CategorySection } from './components/CategorySection';
import { Favorites } from './components/Favorites';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Newsletter } from './components/Newsletter';
import { ProductDetails } from './components/ProductDetails';
import { ProductGrid } from './components/ProductGrid';
import { SearchAndFilters } from './components/SearchAndFilters';
import { Toast, ToastMessage } from './components/Toast';
import { PRODUCTS } from './data/products';
import { CartItem, GarmentSize, Product, ProductCategory, SortOption } from './types/product';

const CART_STORAGE_KEY = 'lola_shop_cart_v1';
const FAVORITES_STORAGE_KEY = 'lola_shop_favorites_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadStoredJson<CartItem[]>(CART_STORAGE_KEY, []));
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    loadStoredJson<string[]>(FAVORITES_STORAGE_KEY, [])
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [favoritesOpen, setFavoritesOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const catalogSectionRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [favoriteIds]);

  const showToast = (text: string, type: ToastMessage['type']) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, type });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const scrollToCatalog = () => {
    catalogSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<ProductCategory, number> = {
      all: PRODUCTS.length,
      'ko-ylaklar': 0,
      kostyumlar: 0,
      kundalik: 0,
      klassik: 0,
      ustki: 0,
      'yubka-shim': 0,
      aksessuarlar: 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (onlyNew && !p.isNew) return false;
      if (onlyDiscount && !p.discountPercent) return false;
      if (q) {
        const haystack = `${p.name} ${p.categoryLabel} ${p.description}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'newest':
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'discount':
        sorted.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
        break;
      default:
        break;
    }
    return sorted;
  }, [searchQuery, activeCategory, sortBy, onlyNew, onlyDiscount]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    activeCategory !== 'all' ||
    sortBy !== 'featured' ||
    onlyNew ||
    onlyDiscount;

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setSortBy('featured');
    setOnlyNew(false);
    setOnlyDiscount(false);
  };

  const handleToggleFavorite = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setFavoriteIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      if (product) {
        showToast(
          exists
            ? `${product.name} sevimlilardan olib tashlandi`
            : `${product.name} sevimlilarga qo‘shildi`,
          'favorite'
        );
      }
      return next;
    });
  };

  const addItemToCart = ({
    product,
    size,
    colorName,
    colorHex,
    quantity,
  }: {
    product: Product;
    size: GarmentSize;
    colorName: string;
    colorHex: string;
    quantity: number;
  }) => {
    const key = `${product.id}__${size}__${colorName}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          categoryLabel: product.categoryLabel,
          price: product.price,
          image: product.image,
          atelierType: product.atelierType,
          size,
          colorName,
          colorHex,
          quantity,
        },
      ];
    });
    showToast(`${product.name} savatga qo‘shildi (${size})`, 'cart');
  };

  const handleQuickAdd = (product: Product) => {
    const defaultSize: GarmentSize = product.sizes.includes('M')
      ? 'M'
      : product.sizes[0] ?? 'Universal';
    const defaultColor = product.colors[0] ?? { name: 'Asosiy rang', hex: '#EAE0CE' };
    addItemToCart({
      product,
      size: defaultSize,
      colorName: defaultColor.name,
      colorHex: defaultColor.hex,
      quantity: 1,
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Savat tozalandi', 'info');
  };

  const totalCartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );

  const favoriteProducts = useMemo(
    () => PRODUCTS.filter((p) => favoriteIds.includes(p.id)),
    [favoriteIds]
  );

  const popularProducts = useMemo(
    () => PRODUCTS.filter((p) => p.isPopular),
    []
  );

  const similarProducts = useMemo(() => {
    if (!selectedProduct) return [];
    const sameCategory = PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && p.category === selectedProduct.category
    );
    const others = PRODUCTS.filter(
      (p) => p.id !== selectedProduct.id && p.category !== selectedProduct.category
    );
    return [...sameCategory, ...others].slice(0, 4);
  }, [selectedProduct]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF8F6] text-[#141212]">
        <Header
          cartCount={totalCartCount}
          favoritesCount={favoriteIds.length}
          activeCategory={activeCategory}
          onlyNew={onlyNew}
          onlyDiscount={onlyDiscount}
          onNavigateHome={scrollToTop}
          onSelectNavFilter={({ category = 'all', onlyNew: newFlag = false, onlyDiscount: discFlag = false }) => {
            setActiveCategory(category);
            setOnlyNew(newFlag);
            setOnlyDiscount(discFlag);
            scrollToCatalog();
          }}
          onOpenSearch={() => {
            scrollToCatalog();
            window.setTimeout(() => searchInputRef.current?.focus(), 350);
          }}
          onOpenFavorites={() => setFavoritesOpen(true)}
          onOpenCart={() => setCartOpen(true)}
        />

        <main className="flex-1">
          <HeroSection
            onViewCollection={() => {
              resetFilters();
              scrollToCatalog();
            }}
            onViewNewArrivals={() => {
              setActiveCategory('all');
              setOnlyNew(true);
              setOnlyDiscount(false);
              scrollToCatalog();
            }}
          />

          <CategorySection
            activeCategory={activeCategory}
            counts={categoryCounts}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              scrollToCatalog();
            }}
          />

          <section
            id="catalog"
            ref={catalogSectionRef}
            className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
          >
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.18em] text-[#9E5363] uppercase">
                  Yangi kolleksiya
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-[#141212] sm:text-4xl">
                  Mavsumiy ayollar kiyimlari
                </h2>
              </div>
              <p className="text-xs text-[#57514E]">
                Ko‘rsatilgan narx va mahsulotlar namunaviy demo katalogidir
              </p>
            </div>

            <SearchAndFilters
              searchInputRef={searchInputRef}
              searchQuery={searchQuery}
              activeCategory={activeCategory}
              sortBy={sortBy}
              onlyNew={onlyNew}
              onlyDiscount={onlyDiscount}
              resultCount={filteredProducts.length}
              hasActiveFilters={hasActiveFilters}
              onSearchChange={setSearchQuery}
              onCategoryChange={setActiveCategory}
              onSortChange={setSortBy}
              onToggleOnlyNew={() => setOnlyNew((prev) => !prev)}
              onToggleOnlyDiscount={() => setOnlyDiscount((prev) => !prev)}
              onResetFilters={resetFilters}
            />

            <ProductGrid
              products={filteredProducts}
              favoriteIds={favoriteIds}
              onToggleFavorite={handleToggleFavorite}
              onQuickAdd={handleQuickAdd}
              onOpenDetails={setSelectedProduct}
              onResetFilters={resetFilters}
            />
          </section>

          <AboutAndBenefits
            popularProducts={popularProducts}
            onOpenDetails={setSelectedProduct}
          />

          <Newsletter />
        </main>

        <Footer
          onNavigateHome={scrollToTop}
          onSelectCategory={(cat) => {
            setActiveCategory(cat);
            setOnlyNew(false);
            setOnlyDiscount(false);
            scrollToCatalog();
          }}
          onOpenAbout={() => {
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <ProductDetails
          product={selectedProduct}
          similarProducts={similarProducts}
          isFavorite={selectedProduct ? favoriteIds.includes(selectedProduct.id) : false}
          onClose={() => setSelectedProduct(null)}
          onSelectProduct={setSelectedProduct}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={(payload) => {
            addItemToCart(payload);
            setSelectedProduct(null);
          }}
        />

        <CartDrawer
          isOpen={cartOpen}
          items={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onBrowseCatalog={scrollToCatalog}
        />

        <Favorites
          isOpen={favoritesOpen}
          products={favoriteProducts}
          onClose={() => setFavoritesOpen(false)}
          onRemoveFavorite={handleToggleFavorite}
          onOpenDetails={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  );
}
