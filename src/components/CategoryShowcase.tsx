import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CategoryId, CategoryInfo } from '../types';
import { assetUrl } from '../lib/assetUrl';

interface CategoryShowcaseProps {
  categories: CategoryInfo[];
  onSelectCategory: (id: CategoryId) => void;
}

export function CategoryShowcase({ categories, onSelectCategory }: CategoryShowcaseProps) {
  return (
    <section id="categories" className="relative py-16 sm:py-24 lg:py-32 bg-[#0D0906] border-y border-[#D4AF6A]/12 scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-10 sm:mb-14 lg:mb-16">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="w-8 sm:w-10 h-px bg-[#D4AF6A]" />
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                Curated Spaces
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] text-[#F6EFE2]">
              Explore Six Signature{' '}
              <span className="italic text-gold-gradient">Galleries</span>
            </h2>
          </div>
          <p className="max-w-md text-[14px] sm:text-[15px] leading-relaxed text-[#A99B87]">
            Select any room collection to open its complete interactive catalogue, finishes, and direct showroom enquiry options.
          </p>
        </div>

        {/* 6 Editorial Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {categories.map((cat, idx) => (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.75, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative text-left rounded-[26px] p-[1px] bg-gradient-to-br from-[#D4AF6A]/28 via-[#2E2015]/60 to-[#D4AF6A]/18 hover:from-[#F3DCA4]/75 hover:via-[#D4AF6A]/55 hover:to-[#8C6223]/60 transition-all duration-500 shadow-[0_24px_60px_rgba(0,0,0,0.5)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
            >
              <div className="relative rounded-[25px] overflow-hidden bg-[#140E09] aspect-[4/3] sm:aspect-[5/4] flex flex-col justify-end">
                {/* Editorial Photo */}
                <img
                  src={assetUrl(cat.image)}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
                />

                {/* Hover Warm Spotlight Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090705] via-[#090705]/45 to-[#090705]/10 group-hover:via-[#090705]/35 transition-colors duration-500" />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_0%,rgba(243,220,164,0.22),transparent_60%)]" />

                {/* Top Meta Row */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#090705]/70 backdrop-blur-md border border-[#D4AF6A]/30 text-[10px] uppercase tracking-[0.22em] text-[#F3DCA4]">
                    0{idx + 1} • {cat.itemCount} Pieces
                  </span>
                  <span className="w-10 h-10 rounded-full bg-[#090705]/65 backdrop-blur-md border border-[#D4AF6A]/35 flex items-center justify-center text-[#F3DCA4] group-hover:bg-[#D4AF6A] group-hover:text-[#090705] group-hover:rotate-45 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="relative z-10 p-6 sm:p-7">
                  <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#D4AF6A] mb-2">
                    {cat.featuredLabel}
                  </p>
                  <h3 className="font-serif-luxury text-3xl sm:text-[32px] font-medium text-[#F6EFE2] leading-tight group-hover:text-[#F3DCA4] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#C8BBA6]/90 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#D4AF6A]/20 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#F3DCA4]">
                    <span>Open Collection</span>
                    <span className="w-8 h-px bg-[#D4AF6A] group-hover:w-14 transition-all duration-300" />
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
