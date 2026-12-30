import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, MessageCircle, Rotate3d } from 'lucide-react';
import { Product } from '../types';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { assetUrl } from '../lib/assetUrl';

interface ProductCard3DProps {
  product: Product;
  onOpenDetails: (product: Product) => void;
  index?: number;
}

export function ProductCard3D({ product, onOpenDetails, index = 0 }: ProductCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [transform, setTransform] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setCanTilt(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setCanTilt(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 14;
    const rotateX = (0.5 - py) * 12;
    setTransform({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND.name} Furniture (${BRAND.city}), I'm interested in "${product.name}" (${product.categoryLabel}).${
      product.price ? ` Listed reference: ${formatINR(product.price)}.` : ''
    } Please share availability, finish options, and best showroom pricing.`
  );

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.28), ease: [0.22, 1, 0.36, 1] }}
      className="perspective-1200 h-full"
    >
      <div
        ref={cardRef}
        onMouseEnter={() => canTilt && setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform:
            canTilt && isHovered
              ? `rotateX(${transform.rotateX}deg) rotateY(${transform.rotateY}deg) translateZ(10px)`
              : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
          transition:
            canTilt && isHovered
              ? 'transform 0.08s ease-out, box-shadow 0.3s ease'
              : 'transform 0.55s cubic-bezier(0.22,1,0.36,1), box-shadow 0.45s ease',
        }}
        className={`group relative h-full flex flex-col rounded-[22px] sm:rounded-[24px] p-[1px] preserve-3d ${
          canTilt && isHovered
            ? 'bg-gradient-to-br from-[#F3DCA4]/65 via-[#D4AF6A]/35 to-[#8C6223]/55 shadow-[0_28px_68px_rgba(0,0,0,0.72),0_0_32px_rgba(212,175,106,0.16)]'
            : 'bg-gradient-to-br from-[#D4AF6A]/22 via-[#2A1D13]/70 to-[#D4AF6A]/10 shadow-[0_14px_40px_rgba(0,0,0,0.45)]'
        }`}
      >
        <div className="relative h-full flex flex-col rounded-[21px] sm:rounded-[23px] overflow-hidden bg-gradient-to-b from-[#1B130C] to-[#110C08]">
          {canTilt && (
            <div
              className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background: `radial-gradient(circle 220px at ${transform.glareX}% ${transform.glareY}%, rgba(243,220,164,0.14), transparent 70%)`,
              }}
            />
          )}

          {/* Product Photograph Frame */}
          <div
            onClick={() => onOpenDetails(product)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenDetails(product);
              }
            }}
            className="relative aspect-[4/3] overflow-hidden bg-[#0E0906] cursor-pointer"
          >
            <img
              src={assetUrl(product.image)}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#110C08] via-transparent to-black/25" />

            {/* Badges */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
              {product.badge ? (
                <span className="px-2.5 sm:px-3 py-1 rounded-full bg-[#090705]/80 backdrop-blur-md border border-[#D4AF6A]/45 text-[9.5px] uppercase tracking-[0.2em] text-[#F3DCA4]">
                  {product.badge}
                </span>
              ) : (
                <span />
              )}

              {product.angles && product.angles.length > 1 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF6A]/92 text-[#090705] font-semibold text-[9.5px] uppercase tracking-[0.16em] shadow-md">
                  <Rotate3d className="w-3 h-3" />
                  360°
                </span>
              )}
            </div>

            {/* Finish swatches strip */}
            <div className="absolute bottom-3 left-3.5 flex items-center gap-1.5 z-10">
              {product.finishes.map((f) => (
                <span
                  key={f.name}
                  title={f.name}
                  className="w-3 h-3 rounded-full border border-[#F6EFE2]/45 shadow"
                  style={{ backgroundColor: f.hex }}
                />
              ))}
            </div>
          </div>

          {/* Card Content */}
          <div className="flex flex-col flex-1 p-4 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF6A]/90 shrink-0">
                {product.categoryLabel}
              </span>
              <span className="text-[10px] text-[#93826D] truncate text-right">
                {product.material.split('•')[0].trim().replace('100% ', '')}
              </span>
            </div>

            <h3 className="font-serif-luxury text-[22px] sm:text-[24px] leading-snug text-[#F6EFE2] group-hover:text-[#F3DCA4] transition-colors">
              {product.name}
            </h3>

            <p className="mt-1.5 sm:mt-2 text-[13px] leading-relaxed text-[#B2A48F] line-clamp-2 min-h-[2.6em]">
              {product.description}
            </p>

            {/* Price Line */}
            <div className="mt-auto pt-4 sm:pt-5">
              <div className="pt-3.5 sm:pt-4 border-t border-[#D4AF6A]/16 flex items-baseline justify-between gap-2">
                <div>
                  <p className="font-serif-luxury text-[22px] sm:text-2xl text-[#F3DCA4] font-medium tracking-wide">
                    {formatINR(product.price)}
                  </p>
                  {product.priceNote && (
                    <p className="text-[10px] text-[#93826D] tracking-wide mt-0.5">
                      {product.priceNote}
                    </p>
                  )}
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#C8BBA6]/70 shrink-0">
                  {product.warranty}
                </span>
              </div>
            </div>

            {/* Action Buttons (comfortable 44px mobile touch targets) */}
            <div className="mt-4 sm:mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => onOpenDetails(product)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] py-2.5 px-3 rounded-xl border border-[#D4AF6A]/35 bg-[#211710]/70 hover:bg-[#D4AF6A]/16 hover:border-[#F3DCA4]/70 text-[#F6EFE2] text-[11px] uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5 text-[#D4AF6A]" />
                <span>Details</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[42px] py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#B8863B] via-[#D4AF6A] to-[#B8863B] text-[#090705] font-semibold text-[11px] uppercase tracking-[0.14em] hover:brightness-110 transition-all duration-300"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
