import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Compass, MapPin, Sparkles } from 'lucide-react';
import { GoldParticles } from './GoldParticles';
import { BRAND } from '../config/brand';
import { assetUrl } from '../lib/assetUrl';

interface HeroProps {
  totalProducts: number;
  totalCategories: number;
  onExplore: () => void;
}

export function Hero({ totalProducts, totalCategories, onExplore }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.78], [0, 56]);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover) return;
    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouse({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center overflow-hidden bg-[#090705]"
    >
      {/* Background Cinematic Layer with 3D Parallax & Ken Burns Zoom */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-[-4%] transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${mouse.x * -14}px, ${mouse.y * -10}px, 0) scale(1.06)`,
          }}
        >
          <img
            src={assetUrl('/images/hero-living.jpg')}
            alt="BADAM'S luxury dark walnut living room showroom interior"
            className="w-full h-full object-cover object-center animate-ken-burns opacity-90"
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#090705]/92 via-[#090705]/62 to-[#090705]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090705] via-transparent to-[#090705]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_25%_55%,rgba(184,134,59,0.16),transparent_68%)]" />
      </motion.div>

      {/* Gold glowing light trails & floating dust particles */}
      <GoldParticles className="absolute inset-0 w-full h-full z-10" />

      {/* Subtle floating gold decorative architectural rings (PC/Tablet) */}
      <div
        className="pointer-events-none absolute right-[8%] top-[18%] hidden lg:block z-10 transition-transform duration-700 ease-out"
        style={{ transform: `translate3d(${mouse.x * 20}px, ${mouse.y * 16}px, 0)` }}
        aria-hidden="true"
      >
        <div className="w-56 h-56 rounded-full border border-[#D4AF6A]/16 animate-float-slow flex items-center justify-center">
          <div className="w-40 h-40 rounded-full border border-[#F3DCA4]/12 border-dashed" />
        </div>
      </div>

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-20 max-w-[1440px] w-full mx-auto px-4 sm:px-8 lg:px-12 pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
      >
        <div className="max-w-3xl">
          {/* Location & Brand Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#17100A]/80 border border-[#D4AF6A]/32 backdrop-blur-md mb-6 sm:mb-7"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#F3DCA4]">
              {BRAND.fullName}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#D4AF6A]/70 hidden sm:inline-block" />
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#C8BBA6]">
              <MapPin className="w-3 h-3 text-[#D4AF6A]" />
              {BRAND.city}
            </span>
          </motion.div>

          {/* Animated Main Heading */}
          <h1 className="font-serif-luxury text-[clamp(2.45rem,8.4vw,5.75rem)] leading-[1.03] sm:leading-[1.01] font-medium tracking-[-0.015em] text-[#F6EFE2]">
            <motion.span
              className="block"
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              Transform Your Space.
            </motion.span>
            <motion.span
              className="block italic text-gold-gradient mt-1"
              initial={{ opacity: 0, y: 38 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              Elevate Your Living.
            </motion.span>
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 sm:mt-7 max-w-xl text-[14.5px] sm:text-[17.5px] leading-relaxed text-[#E4D9C7]/90 font-light"
          >
            Discover furniture that brings comfort, elegance and timeless style to your home. Handcrafted silhouettes, rich walnut textures, and tailored finishes curated for discerning homes across Vizianagaram &amp; Andhra Pradesh.
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <button
              type="button"
              onClick={onExplore}
              className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-7 sm:px-8 py-4 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B] text-[#090705] font-semibold text-xs sm:text-[13px] uppercase tracking-[0.2em] shadow-[0_14px_40px_rgba(212,175,106,0.32)] hover:brightness-110 transition-all duration-300 cursor-pointer"
            >
              <span className="absolute inset-0 w-1/2 bg-white/35 animate-gold-sweep pointer-events-none" />
              <span className="relative z-10">Explore Collection</span>
              <ArrowDownRight className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-4 rounded-full border border-[#D4AF6A]/45 bg-[#140E09]/70 backdrop-blur-md text-[#F6EFE2] text-xs sm:text-[13px] uppercase tracking-[0.2em] hover:bg-[#D4AF6A]/15 hover:border-[#F3DCA4] transition-all duration-300"
            >
              <span>Contact Us</span>
              <Compass className="w-4 h-4 text-[#D4AF6A] group-hover:rotate-45 transition-transform duration-500" />
            </a>
          </motion.div>

          {/* Editorial Signature Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.78 }}
            className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-[#D4AF6A]/20 grid grid-cols-3 gap-3 sm:gap-10 max-w-xl"
          >
            {[
              { value: `${totalProducts}+`, label: 'Signature Pieces' },
              { value: `${totalCategories}`, label: 'Curated Galleries' },
              { value: '100%', label: 'Showroom Quality' },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-serif-luxury text-2xl sm:text-3xl text-[#F3DCA4] font-medium leading-none">
                  {item.value}
                </p>
                <p className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#C8BBA6]/85 mt-1.5 leading-snug">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Floating Luxury Feature Card (Desktop right side) */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="hidden xl:flex flex-col gap-3 w-[275px] p-5 rounded-2xl glass-walnut border border-[#D4AF6A]/28 shadow-[0_24px_64px_rgba(0,0,0,0.65)] absolute right-12 bottom-32 animate-float-gentle"
        >
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#D4AF6A]">
            <span>Showroom Edition</span>
            <span>2026</span>
          </div>
          <p className="font-serif-luxury text-xl text-[#F6EFE2] leading-snug">
            Crafted in Solid Walnut, Teak &amp; Italian-Inspired Upholstery
          </p>
          <div className="h-px w-full bg-gradient-to-r from-[#D4AF6A]/50 to-transparent" />
          <a
            href="#categories"
            className="text-[11px] uppercase tracking-[0.2em] text-[#F3DCA4] hover:text-white inline-flex items-center gap-2 transition-colors"
          >
            Browse Six Spaces
            <ArrowDownRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator (hidden on short mobile screens) */}
      <motion.a
        href="#categories"
        aria-label="Scroll to categories"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex-col items-center gap-2 text-[#C8BBA6]/75 hover:text-[#F3DCA4] transition-colors"
      >
        <span className="text-[9.5px] uppercase tracking-[0.32em]">Scroll</span>
        <span className="w-5 h-8 rounded-full border border-[#D4AF6A]/45 flex justify-center pt-1.5">
          <motion.span
            animate={{ y: [0, 10, 0], opacity: [1, 0.35, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-2 rounded-full bg-[#D4AF6A]"
          />
        </span>
      </motion.a>
    </section>
  );
}
