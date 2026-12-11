import { FormEvent, useState } from 'react';
import { Info } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setSubmittedNotice('Iltimos, to‘g‘ri elektron pochta manzilini kiriting.');
      return;
    }
    setSubmittedNotice(
      `Demo holati: "${cleaned}" manzili qabul qilindi, ammo haqiqiy obuna serveri mavjud emasligi sababli ma’lumot yuborilmadi.`
    );
    setEmail('');
  };

  return (
    <section className="border-t border-[#E7E0DA] bg-[#F3EEE9] py-14 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-[0.18em] text-[#9E5363] uppercase">
          Yangiliklardan xabardor bo‘ling
        </p>
        <h2 className="font-display text-balance mt-2 text-3xl font-semibold text-[#141212] sm:text-4xl">
          Yangi kolleksiyalar haqida birinchilardan bo‘lib biling
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-[#57514E]">
          Mavsumiy yangiliklar va chegirma e’lonlari uchun elektron pochta maydonidan foydalanib
          ko‘ring (demo ko‘rinish).
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-7 flex max-w-md flex-col gap-2.5 sm:flex-row"
          noValidate
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Elektron pochta manzili
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sizning@email.uz"
            className="h-12 flex-1 rounded-lg border border-[#E7E0DA] bg-white px-4 text-sm text-[#141212] placeholder:text-[#7A726D] focus:border-[#141212] focus:outline-none"
          />
          <button
            type="submit"
            className="h-12 rounded-lg bg-[#141212] px-6 text-sm font-medium text-[#FAF8F6] transition-colors hover:bg-[#9E5363] whitespace-nowrap shrink-0"
          >
            Obuna bo‘lish
          </button>
        </form>

        {submittedNotice && (
          <div
            role="status"
            className="mx-auto mt-4 flex max-w-lg items-start gap-2.5 rounded-xl border border-[#E7E0DA] bg-white px-4 py-3 text-left text-xs leading-relaxed text-[#57514E]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9E5363]" />
            <span>{submittedNotice}</span>
          </div>
        )}
      </div>
    </section>
  );
}
