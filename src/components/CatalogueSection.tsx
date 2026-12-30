import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Database, Search, SlidersHorizontal, X } from 'lucide-react';
import { CategoryId, CategoryInfo, Product } from '../types';
import { ProductCard3D } from './ProductCard3D';

interface CatalogueSectionProps {
  categories: CategoryInfo[];
  products: Product[];
  dataSource: 'supabase' | 'fallback' | 'loading';
  activeCategory: CategoryId | 'all';
  onCategoryChange: (cat: CategoryId | 'all') => void;
  onOpenDetails: (product: Product) => void;
}

export function CatalogueSection({
  categories,
  products,
  dataSource,
  activeCategory,
  onCategoryChange,
  onOpenDetails,
}: CatalogueSectionProps) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name'>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch = activeCategory === 'all' || p.category === activeCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER));
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    } else if (sortBy === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    }

    return list;
  }, [products, activeCategory, query, sortBy]);

  const activeCategoryObj = categories.find((c) => c.id === activeCategory);

  return (
    <section id="catalogue" className="relative py-16 sm:py-24 lg:py-32 scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-10">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-3 sm:mb-4">
              <span className="w-8 sm:w-10 h-px bg-[#D4AF6A]" />
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.28em] text-[#D4AF6A]">
                Complete 3D Furniture Catalogue
              </span>
              {dataSource === 'supabase' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-[9.5px] uppercase tracking-[0.18em] text-emerald-300">
                  <Database className="w-2.5 h-2.5" />
                  Live Catalogue
                </span>
              )}
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] text-[#F6EFE2]">
              {activeCategoryObj ? activeCategoryObj.name : 'All Signature'}{' '}
              <span className="italic text-gold-gradient">
                {activeCategoryObj ? 'Collection' : 'Furniture'}
              </span>
            </h2>
            <p className="mt-2.5 sm:mt-3 text-[14px] sm:text-[15px] text-[#A99B87] max-w-2xl leading-relaxed">
              {activeCategoryObj
                ? activeCategoryObj.description
                : 'Explore every showroom piece on mobile or desktop with perspective depth, finish swatches, interactive inspection, and instant WhatsApp enquiry.'}
            </p>
          </div>

          <div className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#D4AF6A] shrink-0">
            Showing <span className="text-[#F6EFE2] font-semibold">{filtered.length}</span> of {products.length} Pieces
          </div>
        </div>

        {/* Sticky Filter & Controls Bar */}
        <div className="sticky top-[56px] sm:top-[64px] z-30 -mx-4 px-4 sm:-mx-2 sm:px-2 py-3 sm:py-4 mb-7 sm:mb-10 bg-[#090705]/95 backdrop-blur-xl border-y border-[#D4AF6A]/15">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 sm:gap-4">
            {/* Animated Category Pill Rail */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 min-w-0">
              <button
                type="button"
                onClick={() => onCategoryChange('all')}
                className={`relative px-3.5 py-2 rounded-full text-[10.5px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                  activeCategory === 'all'
                    ? 'text-[#090705] font-semibold'
                    : 'text-[#C8BBA6] hover:text-[#F6EFE2] border border-[#D4AF6A]/22'
                }`}
              >
                {activeCategory === 'all' && (
                  <motion.span
                    layoutId="catFilterActive"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">All ({products.length})</span>
              </button>

              {categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onCategoryChange(cat.id)}
                    className={`relative px-3.5 py-2 rounded-full text-[10.5px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer shrink-0 ${
                      isActive
                        ? 'text-[#090705] font-semibold'
                        : 'text-[#C8BBA6] hover:text-[#F6EFE2] border border-[#D4AF6A]/22'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="catFilterActive"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">
                      {cat.shortName} ({cat.itemCount})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative flex-1 sm:flex-initial min-w-0">
                <Search className="w-3.5 h-3.5 text-[#D4AF6A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter pieces..."
                  aria-label="Filter furniture pieces"
                  className="w-full sm:w-44 pl-9 pr-8 py-2 rounded-full bg-[#17100A] border border-[#D4AF6A]/25 text-base sm:text-xs text-[#F6EFE2] placeholder:text-[#93826D] focus:outline-none focus:border-[#D4AF6A]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear filter"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#93826D] hover:text-[#F6EFE2] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative inline-flex items-center shrink-0">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF6A] absolute left-3 pointer-events-none" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  aria-label="Sort furniture"
                  className="pl-8 pr-5 py-2 rounded-full bg-[#17100A] border border-[#D4AF6A]/25 text-xs text-[#F6EFE2] focus:outline-none focus:border-[#D4AF6A] cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="name">Name A–Z</option>
                  <option value="price-asc">Price Low–High</option>
                  <option value="price-desc">Price High–Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6 lg:gap-7">
            <AnimatePresence mode="popLayout">
              {filtered.map((product, index) => (
                <ProductCard3D
                  key={product.id}
                  product={product}
                  index={index}
                  onOpenDetails={onOpenDetails}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="py-16 sm:py-20 text-center rounded-3xl border border-[#D4AF6A]/20 bg-[#140E09]/60 px-4">
            <p className="font-serif-luxury text-2xl sm:text-3xl text-[#F6EFE2]">No matching pieces found</p>
            <p className="text-sm text-[#A99B87] mt-2">Try clearing your search or choosing another gallery category.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onCategoryChange('all');
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-[#D4AF6A] text-[#090705] font-semibold text-xs uppercase tracking-[0.2em] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
