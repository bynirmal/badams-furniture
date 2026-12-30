import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { CategoryId, CategoryInfo, Product } from '../types';
import { formatINR } from '../config/brand';
import { assetUrl } from '../lib/assetUrl';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  products: Product[];
  categories: CategoryInfo[];
  onSelectProduct: (product: Product) => void;
  onSelectCategory: (id: CategoryId) => void;
}

export function SearchModal({
  open,
  onClose,
  products,
  categories,
  onSelectProduct,
  onSelectCategory,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 8);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q)
    );
  }, [query, products]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[85] flex items-start justify-center pt-4 sm:pt-24 p-3 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: -18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.24 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search furniture catalogue"
            className="relative z-10 w-full max-w-3xl max-h-[86dvh] flex flex-col rounded-3xl p-[1px] bg-gradient-to-br from-[#F3DCA4]/45 via-[#D4AF6A]/22 to-[#8C6223]/35 shadow-[0_32px_100px_rgba(0,0,0,0.8)]"
          >
            <div className="rounded-[23px] bg-[#140E09] overflow-hidden flex flex-col max-h-[86dvh]">
              <div className="flex items-center gap-3 px-4 sm:px-6 py-4 sm:py-5 border-b border-[#D4AF6A]/18 shrink-0">
                <Search className="w-5 h-5 text-[#D4AF6A] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sofas, king beds, dining, wardrobes..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none min-w-0"
                />
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close search"
                  className="w-9 h-9 rounded-full border border-[#D4AF6A]/28 flex items-center justify-center text-[#C8BBA6] hover:text-[#F3DCA4] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-4 sm:px-6 py-3 border-b border-[#D4AF6A]/12 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#93826D] mr-1 shrink-0">
                  Galleries:
                </span>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(cat.id);
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-full bg-[#1F150E] border border-[#D4AF6A]/22 text-[11px] text-[#C8BBA6] hover:border-[#D4AF6A] hover:text-[#F3DCA4] whitespace-nowrap cursor-pointer shrink-0"
                  >
                    {cat.shortName}
                  </button>
                ))}
              </div>

              <div className="overflow-y-auto p-3 sm:p-5 space-y-1.5 sm:space-y-2 flex-1">
                {matches.length > 0 ? (
                  matches.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="w-full flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-2xl hover:bg-[#211710] border border-transparent hover:border-[#D4AF6A]/25 text-left transition-all group cursor-pointer"
                    >
                      <img
                        src={assetUrl(p.image)}
                        alt={p.name}
                        className="w-16 h-12 rounded-xl object-cover border border-[#D4AF6A]/18 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-serif-luxury text-lg sm:text-xl text-[#F6EFE2] group-hover:text-[#F3DCA4] truncate">
                          {p.name}
                        </p>
                        <p className="text-xs text-[#93826D] truncate">
                          {p.categoryLabel} • {formatINR(p.price)}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#D4AF6A] opacity-70 sm:opacity-0 sm:group-hover:opacity-100 sm:-translate-x-1 sm:group-hover:translate-x-0 transition-all shrink-0" />
                    </button>
                  ))
                ) : (
                  <p className="py-12 text-center text-sm text-[#93826D]">
                    No furniture found matching &ldquo;{query}&rdquo;.
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
