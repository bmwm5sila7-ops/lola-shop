import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { ProductCategory } from '../types/product';

interface HeaderProps {
  cartCount: number;
  favoritesCount: number;
  activeCategory: ProductCategory;
  onlyNew: boolean;
  onlyDiscount: boolean;
  onNavigateHome: () => void;
  onSelectNavFilter: (opts: {
    category?: ProductCategory;
    onlyNew?: boolean;
    onlyDiscount?: boolean;
  }) => void;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenCart: () => void;
}

export function Header({
  cartCount,
  favoritesCount,
  activeCategory,
  onlyNew,
  onlyDiscount,
  onNavigateHome,
  onSelectNavFilter,
  onOpenSearch,
  onOpenFavorites,
  onOpenCart,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    {
      label: 'Bosh sahifa',
      active: false,
      onClick: () => {
        onNavigateHome();
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Yangi kolleksiya',
      active: onlyNew && activeCategory === 'all',
      onClick: () => {
        onSelectNavFilter({ category: 'all', onlyNew: true, onlyDiscount: false });
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Kiyimlar',
      active: activeCategory === 'all' && !onlyNew && !onlyDiscount,
      onClick: () => {
        onSelectNavFilter({ category: 'all', onlyNew: false, onlyDiscount: false });
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Ko‘ylaklar',
      active: activeCategory === 'ko-ylaklar',
      onClick: () => {
        onSelectNavFilter({ category: 'ko-ylaklar', onlyNew: false, onlyDiscount: false });
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Kostyumlar',
      active: activeCategory === 'kostyumlar',
      onClick: () => {
        onSelectNavFilter({ category: 'kostyumlar', onlyNew: false, onlyDiscount: false });
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Aksessuarlar',
      active: activeCategory === 'aksessuarlar',
      onClick: () => {
        onSelectNavFilter({ category: 'aksessuarlar', onlyNew: false, onlyDiscount: false });
        setMobileMenuOpen(false);
      },
    },
    {
      label: 'Chegirmalar',
      active: onlyDiscount,
      onClick: () => {
        onSelectNavFilter({ category: 'all', onlyNew: false, onlyDiscount: true });
        setMobileMenuOpen(false);
      },
    },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        isScrolled
          ? 'border-b border-[#E7E0DA] bg-[#FAF8F6]/95 backdrop-blur-md'
          : 'border-b border-[#E7E0DA]/70 bg-[#FAF8F6]/90 backdrop-blur-sm'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-200 sm:px-6 lg:gap-8 lg:px-8 ${
          isScrolled ? 'h-14 sm:h-16' : 'h-16 sm:h-[72px]'
        }`}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#141212] transition-colors hover:bg-[#F3EEE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] lg:hidden"
            aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="font-display text-2xl font-semibold tracking-[0.14em] text-[#141212] whitespace-nowrap shrink-0 sm:text-[26px]"
          >
            LOLA SHOP
          </a>
        </div>

        <nav
          aria-label="Asosiy menyu"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.onClick}
              className={`relative py-1 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#141212] ${
                item.active
                  ? 'text-[#141212]'
                  : 'text-[#57514E] hover:text-[#141212]'
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#9E5363]" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              onOpenSearch();
              setMobileMenuOpen(false);
            }}
            aria-label="Mahsulot qidirish"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#141212] transition-colors hover:bg-[#F3EEE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212]"
          >
            <Search className="h-[19px] w-[19px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenFavorites();
              setMobileMenuOpen(false);
            }}
            aria-label={`Sevimlilar (${favoritesCount})`}
            className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#141212] transition-colors hover:bg-[#F3EEE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212]"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.75} />
            {favoritesCount > 0 && (
              <span className="tabular-nums absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#9E5363] px-1 text-[10px] font-semibold text-white">
                {favoritesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenCart();
              setMobileMenuOpen(false);
            }}
            aria-label={`Savat (${cartCount})`}
            className="relative flex h-10 items-center gap-2 rounded-lg bg-[#141212] px-3 text-xs font-medium text-[#FAF8F6] transition-colors hover:bg-[#2A2524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] whitespace-nowrap shrink-0 sm:px-3.5"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Savat</span>
            <span className="tabular-nums flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F5E6E8] px-1 text-[11px] font-semibold text-[#141212]">
              {cartCount}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-[#E7E0DA] bg-[#FAF8F6] px-4 py-4 shadow-md lg:hidden"
          >
            <nav aria-label="Mobil menyu" className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors ${
                    item.active
                      ? 'bg-[#F5E6E8]/70 text-[#141212]'
                      : 'text-[#57514E] hover:bg-[#F3EEE9] hover:text-[#141212]'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && <span className="h-1.5 w-1.5 rounded-full bg-[#9E5363]" />}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
