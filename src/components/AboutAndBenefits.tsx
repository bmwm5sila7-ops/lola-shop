import { motion } from 'motion/react';
import { BookOpen, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { formatUZS } from '../data/products';
import { Product } from '../types/product';
import { ProductVisual } from './ProductVisual';

interface AboutAndBenefitsProps {
  popularProducts: Product[];
  onOpenDetails: (product: Product) => void;
}

const BENEFITS = [
  {
    icon: Sparkles,
    title: 'Zamonaviy dizayn va kolleksiyalar',
    description:
      'Har bir mavsum uchun nafis ranglar, minimalist bichimlar va zamonaviy ayollar uslubiga mos namunalar.',
  },
  {
    icon: BookOpen,
    title: 'Mahsulotlar haqida tushunarli ma’lumot',
    description:
      'Har bir model uchun mato tarkibi, mavjud o‘lchamlar (XS–XL), ranglar va aniq narxlar ko‘rsatilgan.',
  },
  {
    icon: Search,
    title: 'Qulay mahsulot qidiruvi',
    description:
      'Nomi, kategoriyasi, chegirmasi va narx tartibi bo‘yicha sahifani yangilamasdan tezkor saralash.',
  },
  {
    icon: ShoppingBag,
    title: 'Oson boshqariladigan savat',
    description:
      'Sevimlilar va savat holati brauzeringizda saqlanadi, sonini o‘zgartirish va umumiy summani ko‘rish qulay.',
  },
];

export function AboutAndBenefits({ popularProducts, onOpenDetails }: AboutAndBenefitsProps) {
  return (
    <>
      <section className="border-t border-[#E7E0DA] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#9E5363] uppercase">
                Mashhur mahsulotlar
              </p>
              <h2 className="font-display mt-1 text-3xl font-semibold text-[#141212] sm:text-4xl">
                Eng ko‘p ko‘riladigan namunaviy modellar
              </h2>
            </div>
            <p className="text-xs text-[#57514E]">
              Katalogdagi eng sara namunalar · Demo ko‘rinishi
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {popularProducts.slice(0, 4).map((product) => (
              <motion.button
                key={product.id}
                type="button"
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                onClick={() => onOpenDetails(product)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7E0DA] bg-[#FAF8F6] text-left transition-shadow hover:shadow-md"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F3EEE9]">
                  <ProductVisual
                    image={product.image}
                    atelierType={product.atelierType}
                    alt={product.name}
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 sm:p-4">
                  <p className="text-[11px] text-[#57514E] uppercase">{product.viewsLabel}</p>
                  <h3 className="mt-1 text-sm font-semibold text-[#141212] group-hover:text-[#9E5363]">
                    {product.name}
                  </h3>
                  <p className="tabular-nums mt-1.5 text-sm font-semibold text-[#141212]">
                    {formatUZS(product.price)}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-[#E7E0DA] bg-[#FAF8F6] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.18em] text-[#9E5363] uppercase">
                Biz haqimizda
              </p>
              <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-[#141212] sm:text-4xl">
                Nafislik va soddalik uyg‘unlashgan ayollar modasi.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#57514E]">
                LOLA SHOP — zamonaviy ayollar modasi, didli minimalizm va kundalik qulaylikka
                e’tibor qaratadigan onlayn kiyim-kechak vitrinasi. Biz har bir modelda mato
                tozaligi, erkin siluet va uzoq muddat urfdan qolmaydigan klassik shakllarni
                birlashtiramiz.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-[#E7E0DA] bg-white p-5 sm:p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E6E8] text-[#9E5363]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#141212]">{benefit.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#57514E]">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
