import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { assetUrl } from '../lib/assetUrl';

interface GalleryItem {
  title: string;
  subtitle: string;
  image: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: 'Grand Living Sanctuary',
    subtitle: 'Walnut Paneling • Curved Boucle • Brass Lighting',
    image: '/images/hero-living.jpg',
  },
  {
    title: 'Sculptural Lounge Vignette',
    subtitle: 'Curved Cream Velvet • Travertine & Walnut',
    image: '/images/cat-living.jpg',
  },
  {
    title: 'Master Bedroom Suite',
    subtitle: 'Fluted Walnut • Warm Linen • Amber Pendants',
    image: '/images/cat-bedroom.jpg',
  },
  {
    title: 'Formal Dining Gallery',
    subtitle: 'Solid Dark Walnut • Sculptural Chandelier',
    image: '/images/cat-dining.jpg',
  },
  {
    title: 'Bespoke Walk-In Storage',
    subtitle: 'Illuminated Walnut • Smoked Glass Doors',
    image: '/images/cat-storage.jpg',
  },
  {
    title: 'Executive Private Study',
    subtitle: 'Sweeping Walnut Desk • Cognac Leather',
    image: '/images/cat-office.jpg',
  },
  {
    title: 'Artisan Decor Atelier',
    subtitle: 'Hand-Carved Accent Pieces • Warm Ceramics',
    image: '/images/cat-decor.jpg',
  },
  {
    title: 'Vizianagaram Flagship Floor',
    subtitle: 'Curated Luxury Furniture Experience',
    image: '/images/about-showroom.jpg',
  },
];

export function GallerySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = () => setActiveSlide((s) => (s + 1) % GALLERY_ITEMS.length);
  const prevSlide = () => setActiveSlide((s) => (s - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 48) {
      if (dx < 0) nextSlide();
      else prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <section id="gallery" className="relative py-16 sm:py-24 lg:py-32 bg-[#0D0906] border-y border-[#D4AF6A]/12 overflow-hidden scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="w-8 sm:w-10 h-px bg-[#D4AF6A]" />
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                Showroom Lookbook
              </span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] text-[#F6EFE2]">
              Design <span className="italic text-gold-gradient">Gallery</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous showroom look"
              className="w-11 h-11 rounded-full border border-[#D4AF6A]/35 bg-[#17100A] flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next showroom look"
              className="w-11 h-11 rounded-full border border-[#D4AF6A]/35 bg-[#17100A] flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Hero Carousel Frame (swipe-friendly on mobile) */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative rounded-[22px] sm:rounded-[28px] p-[1px] bg-gradient-to-br from-[#F3DCA4]/45 via-[#D4AF6A]/18 to-[#8C6223]/40 shadow-[0_32px_90px_rgba(0,0,0,0.65)] mb-5 sm:mb-8"
        >
          <div className="relative aspect-[4/3] sm:aspect-[16/9] max-h-[580px] w-full rounded-[21px] sm:rounded-[27px] overflow-hidden bg-[#140E09]">
            <AnimatePresence mode="wait">
              <motion.img
                key={GALLERY_ITEMS[activeSlide].image}
                src={assetUrl(GALLERY_ITEMS[activeSlide].image)}
                alt={GALLERY_ITEMS[activeSlide].title}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-[#090705]/92 via-[#090705]/15 to-[#090705]/20" />

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-9 sm:left-9 sm:right-9 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <span className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                  0{activeSlide + 1} / 0{GALLERY_ITEMS.length}
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-4xl text-[#F6EFE2] mt-0.5 sm:mt-1 leading-tight">
                  {GALLERY_ITEMS[activeSlide].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#C8BBA6] mt-0.5 sm:mt-1">
                  {GALLERY_ITEMS[activeSlide].subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIdx(activeSlide)}
                className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#090705]/75 backdrop-blur-md border border-[#D4AF6A]/45 text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Full View
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail Rail (smooth horizontal scroll on phone, grid on tablet/PC) */}
        <div className="flex sm:grid sm:grid-cols-4 lg:grid-cols-8 gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-1">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActiveSlide(idx)}
              className={`group relative w-24 sm:w-auto shrink-0 aspect-[4/3] rounded-xl overflow-hidden border transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'border-[#D4AF6A] ring-2 ring-[#D4AF6A]/35 sm:scale-[1.03]'
                  : 'border-[#D4AF6A]/18 opacity-65 hover:opacity-100'
              }`}
            >
              <img
                src={assetUrl(item.image)}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <div className="fixed inset-0 z-[85] flex items-center justify-center p-3 sm:p-6 bg-black/94 backdrop-blur-lg">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full border border-[#D4AF6A]/45 bg-[#17100A] flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] cursor-pointer z-20"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => ((i ?? 0) - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
              aria-label="Previous image"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#D4AF6A]/40 bg-[#17100A]/80 flex items-center justify-center text-[#F3DCA4] cursor-pointer z-20"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => setLightboxIdx((i) => ((i ?? 0) + 1) % GALLERY_ITEMS.length)}
              aria-label="Next image"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#D4AF6A]/40 bg-[#17100A]/80 flex items-center justify-center text-[#F3DCA4] cursor-pointer z-20"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-5xl w-full"
            >
              <img
                src={assetUrl(GALLERY_ITEMS[lightboxIdx].image)}
                alt={GALLERY_ITEMS[lightboxIdx].title}
                className="w-full max-h-[75dvh] object-contain rounded-2xl border border-[#D4AF6A]/25"
              />
              <div className="text-center mt-4 px-2">
                <p className="font-serif-luxury text-xl sm:text-2xl text-[#F3DCA4]">
                  {GALLERY_ITEMS[lightboxIdx].title}
                </p>
                <p className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#C8BBA6] mt-1">
                  {GALLERY_ITEMS[lightboxIdx].subtitle}
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
