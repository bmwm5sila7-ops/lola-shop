import { Instagram, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ProductCategory } from '../types/product';

interface FooterProps {
  onNavigateHome: () => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenAbout: () => void;
}

export function Footer({ onNavigateHome, onSelectCategory, onOpenAbout }: FooterProps) {
  return (
    <footer className="border-t border-[#E7E0DA] bg-[#141212] text-[#FAF8F6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="font-display text-2xl font-semibold tracking-[0.14em] text-[#FAF8F6]"
            >
              LOLA SHOP
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#C7BDBA]">
              Zamonaviy ayollar kiyimlari, nafis ko‘ylaklar va minimalist obrazlar internet-do‘koni
              (frontend demo loyihasi).
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F5E6E8] uppercase">
              Bo‘limlar
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#D6CECA]">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="transition-colors hover:text-white"
                >
                  Bosh sahifa
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('ko-ylaklar')}
                  className="transition-colors hover:text-white"
                >
                  Ko‘ylaklar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('kostyumlar')}
                  className="transition-colors hover:text-white"
                >
                  Kostyumlar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('ustki')}
                  className="transition-colors hover:text-white"
                >
                  Ustki kiyimlar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectCategory('aksessuarlar')}
                  className="transition-colors hover:text-white"
                >
                  Aksessuarlar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="transition-colors hover:text-white"
                >
                  Biz haqimizda
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.16em] text-[#F5E6E8] uppercase">
              Namuna aloqa ma’lumotlari
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D6CECA]">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#F5E6E8]" />
                <span>Toshkent sh., Amir Temur ko‘chasi (Namuna)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F5E6E8]" />
                <span className="tabular-nums">+998 (71) 000-00-00 (Namuna)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F5E6E8]" />
                <span>aloqa@lolashop-demo.uz</span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (tashqi havola)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#FAF8F6] transition-colors hover:border-[#F5E6E8] hover:text-[#F5E6E8]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram (tashqi havola)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-[#FAF8F6] transition-colors hover:border-[#F5E6E8] hover:text-[#F5E6E8]"
              >
                <Send className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#A89E9A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} LOLA SHOP. Barcha huquqlar himoyalangan (Demo vitrina).</p>
          <p>Haqiqiy to‘lov va buyurtma tizimi ulanmagan.</p>
        </div>
      </div>
    </footer>
  );
}
