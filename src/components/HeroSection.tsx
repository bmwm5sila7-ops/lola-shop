import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

interface HeroSectionProps {
  onViewCollection: () => void;
  onViewNewArrivals: () => void;
}

export function HeroSection({ onViewCollection, onViewNewArrivals }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="hero" className="relative w-full overflow-hidden border-b border-[#E7E0DA] bg-[#F3EEE9]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center px-4 py-12 sm:px-6 sm:py-16 lg:col-span-5 lg:px-8 lg:py-24"
        >
          <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#9E5363] uppercase">
            Lola Shop · Yangi mavsum 2026
          </p>

          <h1 className="font-display text-balance text-4xl font-semibold tracking-tight text-[#141212] leading-[1.06] sm:text-5xl lg:text-[56px]">
            Uslubingni kashf et.
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#57514E] sm:text-base">
            Har bir kuningga nafislik qo‘sh. Eng zamonaviy ayollar kiyimlari bilan o‘z uslubingni
            yarat.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onViewCollection}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-[#141212] px-6 py-3 text-sm font-medium text-[#FAF8F6] transition-all duration-200 hover:bg-[#9E5363] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] whitespace-nowrap shrink-0"
            >
              <span>Kolleksiyani ko‘rish</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onViewNewArrivals}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#141212]/25 bg-white/80 px-5 py-3 text-sm font-medium text-[#141212] transition-colors duration-200 hover:border-[#141212] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141212] whitespace-nowrap shrink-0"
            >
              <Sparkles className="h-4 w-4 text-[#9E5363]" />
              <span>Yangi mahsulotlar</span>
            </button>
          </div>

          <div className="mt-10 flex items-center gap-4 border-t border-[#E7E0DA] pt-6 text-xs text-[#57514E]">
            <span>Minimalist bichimlar</span>
            <span aria-hidden="true">·</span>
            <span>Tabiiy matolar</span>
            <span aria-hidden="true">·</span>
            <span>Onlayn demo katalog</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative min-h-[340px] sm:min-h-[440px] lg:col-span-7 lg:min-h-[580px]"
        >
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="LOLA SHOP — zamonaviy ayollar kiyimlari yangi kolleksiyasi"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
            />
          ) : (
            <div className="flex h-full min-h-[340px] w-full items-center justify-center bg-gradient-to-br from-[#F5E6E8] via-[#EFE5DC] to-[#E2D6CB] p-8">
              <span className="font-display text-3xl tracking-widest text-[#141212]">LOLA SHOP</span>
            </div>
          )}

          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141212]/30 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#F3EEE9]/30 lg:via-transparent lg:to-transparent"
            aria-hidden="true"
          />

          <div className="absolute right-4 bottom-4 rounded-xl border border-white/30 bg-[#FAF8F6]/90 px-4 py-3 backdrop-blur-md sm:right-6 sm:bottom-6">
            <p className="text-[11px] font-medium tracking-wider text-[#9E5363] uppercase">
              Mavsumiy qiyofa
            </p>
            <p className="font-display mt-0.5 text-lg font-semibold text-[#141212]">
              Sutli jaket va plisseli ipak ko‘ylak
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
