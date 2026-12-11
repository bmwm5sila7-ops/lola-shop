import { AnimatePresence, motion } from 'motion/react';
import { Check, Heart, Info } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'cart' | 'favorite' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
}

export function Toast({ toast }: ToastProps) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#E7E0DA] bg-[#141212] px-4 py-3 text-sm text-[#FAF8F6] shadow-lg"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5E6E8] text-[#141212]">
              {toast.type === 'cart' && <Check className="h-3.5 w-3.5" strokeWidth={2.2} />}
              {toast.type === 'favorite' && <Heart className="h-3.5 w-3.5 fill-[#9E5363] text-[#9E5363]" />}
              {toast.type === 'info' && <Info className="h-3.5 w-3.5" />}
            </span>
            <span className="leading-snug font-medium">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
