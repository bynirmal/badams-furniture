import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  MessageCircle,
  PhoneCall,
  Rotate3d,
  Ruler,
  ShieldCheck,
  Truck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Product } from '../types';
import { BRAND, buildWhatsAppUrl, formatINR } from '../config/brand';
import { submitEnquiry } from '../lib/catalogApi';
import { assetUrl } from '../lib/assetUrl';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [orbit, setOrbit] = useState({ rx: 0, ry: 0 });
  const [showCallback, setShowCallback] = useState(false);
  const [cbName, setCbName] = useState('');
  const [cbPhone, setCbPhone] = useState('');
  const [cbStatus, setCbStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const dragStartRef = useRef<{ x: number; y: number; angleStart: number } | null>(null);

  useEffect(() => {
    setSelectedFinishIdx(0);
    setAngleIdx(0);
    setZoom(1);
    setOrbit({ rx: 0, ry: 0 });
    setShowCallback(false);
    setCbStatus('idle');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const has360Angles = Boolean(product.angles && product.angles.length > 1);
  const galleryImages = has360Angles ? product.angles! : [product.image];
  const currentImg = galleryImages[angleIdx % galleryImages.length];
  const activeFinish = product.finishes[selectedFinishIdx] ?? product.finishes[0];

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, angleStart: angleIdx };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (has360Angles) {
      const step = Math.round(dx / 55);
      const len = galleryImages.length;
      const next = ((dragStartRef.current.angleStart + step) % len + len) % len;
      setAngleIdx(next);
    } else {
      const ry = Math.max(-18, Math.min(18, dx * 0.12));
      const rx = Math.max(-12, Math.min(12, -dy * 0.09));
      setOrbit({ rx, ry });
    }
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    if (!has360Angles) {
      setOrbit({ rx: 0, ry: 0 });
    }
  };

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCbStatus('saving');
    const res = await submitEnquiry({
      customerName: cbName,
      phone: cbPhone,
      interest: `${product.name} (${product.categoryLabel})`,
      message: `Requested showroom callback for ${product.name} in ${activeFinish?.name ?? 'Standard'} finish.`,
      productId: product.id,
      preferredFinish: activeFinish?.name ?? null,
      source: 'product_modal',
    });
    if (res.ok) {
      setCbStatus('saved');
      setCbName('');
      setCbPhone('');
    } else {
      setCbStatus('error');
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND.name} Furniture (${BRAND.city}), I would like to enquire about:\n\n• Product: ${product.name}\n• Category: ${product.categoryLabel}\n• Preferred Finish: ${activeFinish?.name ?? 'Standard'}\n• Reference Price: ${formatINR(product.price)}\n\nPlease share showroom availability, customization details, and delivery timeline.`
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/84 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 36, scale: 0.97 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="relative z-10 w-full max-w-[1160px] max-h-[94dvh] sm:max-h-[92vh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] p-[1px] bg-gradient-to-br from-[#F3DCA4]/45 via-[#D4AF6A]/22 to-[#8C6223]/40 shadow-[0_40px_120px_rgba(0,0,0,0.85)]"
        >
          {/* Sticky mobile grabber + close bar */}
          <div className="sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-[#120C08]/95 backdrop-blur-md border-b border-[#D4AF6A]/15 sm:hidden rounded-t-[27px]">
            <span className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A] truncate pr-3">
              {product.categoryLabel}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="w-9 h-9 rounded-full bg-[#1F150E] border border-[#D4AF6A]/35 flex items-center justify-center text-[#F3DCA4] shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="sm:rounded-[27px] bg-gradient-to-br from-[#19120B] to-[#0D0906] grid grid-cols-1 lg:grid-cols-12 overflow-hidden pb-safe">
            {/* Desktop Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="hidden sm:flex absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-[#090705]/80 backdrop-blur-md border border-[#D4AF6A]/35 items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Column: Interactive 3D / 360° Product Viewer */}
            <div className="lg:col-span-7 relative bg-[#0A0704] p-4 sm:p-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#D4AF6A]/15">
              <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-[#17100A] border border-[#D4AF6A]/30 text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#F3DCA4]">
                  <Rotate3d className="w-3.5 h-3.5 text-[#D4AF6A] shrink-0" />
                  {has360Angles
                    ? `360° View (${angleIdx + 1}/${galleryImages.length})`
                    : '3D Studio Inspect'}
                </span>

                <div className="flex items-center gap-1.5 sm:pr-10 lg:pr-0">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    aria-label="Zoom out"
                    className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border border-[#D4AF6A]/28 flex items-center justify-center text-[#C8BBA6] hover:text-[#F3DCA4] hover:border-[#D4AF6A] cursor-pointer"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                    aria-label="Zoom in"
                    className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border border-[#D4AF6A]/28 flex items-center justify-center text-[#C8BBA6] hover:text-[#F3DCA4] hover:border-[#D4AF6A] cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative perspective-1200 rounded-2xl overflow-hidden bg-[#120C07] border border-[#D4AF6A]/18 aspect-[4/3] select-none touch-none cursor-grab active:cursor-grabbing"
              >
                <div
                  className="w-full h-full transition-transform duration-200 ease-out"
                  style={{
                    transform: `rotateX(${orbit.rx}deg) rotateY(${orbit.ry}deg) scale(${zoom})`,
                    filter: activeFinish?.filter ?? 'none',
                  }}
                >
                  <img
                    src={assetUrl(currentImg)}
                    alt={`${product.name} - ${activeFinish?.name ?? ''}`}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(243,220,164,0.12),transparent_55%)]" />

                {has360Angles && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAngleIdx((a) => (a - 1 + galleryImages.length) % galleryImages.length);
                      }}
                      aria-label="Previous angle"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#090705]/75 border border-[#D4AF6A]/35 flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setAngleIdx((a) => (a + 1) % galleryImages.length);
                      }}
                      aria-label="Next angle"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#090705]/75 border border-[#D4AF6A]/35 flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#090705]/75 backdrop-blur-md border border-[#D4AF6A]/25 text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] text-[#C8BBA6] whitespace-nowrap">
                  {has360Angles ? 'Drag / Swipe to Rotate 360°' : 'Drag to Tilt in 3D'}
                </div>
              </div>

              {has360Angles && (
                <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {galleryImages.map((img, i) => (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setAngleIdx(i)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer ${
                        i === angleIdx
                          ? 'border-[#D4AF6A] ring-2 ring-[#D4AF6A]/30'
                          : 'border-[#D4AF6A]/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={assetUrl(img)} alt={`Angle ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <p className="mt-3 sm:mt-4 text-[11px] text-[#93826D] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span>Preview Tone: {activeFinish?.name}</span>
                <span>Live wood &amp; fabric samples at {BRAND.city} showroom</span>
              </p>
            </div>

            {/* Right Column: Specification & Enquiry Panel */}
            <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="hidden sm:flex items-center gap-2.5 mb-2">
                  <span className="text-[10.5px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                    {product.categoryLabel}
                  </span>
                  {product.badge && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#D4AF6A]/15 border border-[#D4AF6A]/35 text-[9.5px] uppercase tracking-[0.2em] text-[#F3DCA4]">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#F6EFE2] leading-tight">
                  {product.name}
                </h2>

                <div className="mt-3 sm:mt-4 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-serif-luxury text-2xl sm:text-3xl text-gold-gradient font-semibold">
                    {formatINR(product.price)}
                  </span>
                  {product.priceNote && (
                    <span className="text-xs text-[#93826D]">{product.priceNote}</span>
                  )}
                </div>

                <p className="mt-4 text-[14px] sm:text-[14.5px] leading-relaxed text-[#C8BBA6]">
                  {product.fullDescription}
                </p>

                {/* Finish Selector */}
                <div className="mt-5 sm:mt-6">
                  <p className="text-[10.5px] uppercase tracking-[0.2em] text-[#D4AF6A] mb-2.5">
                    Finish Preview:{' '}
                    <span className="text-[#F6EFE2] normal-case tracking-normal ml-1">
                      {activeFinish?.name}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {product.finishes.map((finish, idx) => (
                      <button
                        key={finish.name}
                        type="button"
                        onClick={() => setSelectedFinishIdx(idx)}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs transition-all cursor-pointer ${
                          selectedFinishIdx === idx
                            ? 'border-[#D4AF6A] bg-[#D4AF6A]/14 text-[#F3DCA4]'
                            : 'border-[#D4AF6A]/20 bg-[#17100A] text-[#C8BBA6] hover:border-[#D4AF6A]/50'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/30 shrink-0"
                          style={{ backgroundColor: finish.hex }}
                        />
                        {finish.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Specs Grid */}
                <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:gap-3">
                  <div className="p-3 rounded-xl bg-[#17100A]/80 border border-[#D4AF6A]/14">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A]">
                      <Layers className="w-3 h-3" /> Material
                    </div>
                    <p className="text-xs text-[#E4D9C7] mt-1 leading-snug">{product.material}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#17100A]/80 border border-[#D4AF6A]/14">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A]">
                      <Ruler className="w-3 h-3" /> Dimensions
                    </div>
                    <p className="text-xs text-[#E4D9C7] mt-1 leading-snug">{product.dimensions}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#17100A]/80 border border-[#D4AF6A]/14">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A]">
                      <ShieldCheck className="w-3 h-3" /> Warranty
                    </div>
                    <p className="text-xs text-[#E4D9C7] mt-1">{product.warranty}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#17100A]/80 border border-[#D4AF6A]/14">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D4AF6A]">
                      <Truck className="w-3 h-3" /> Delivery
                    </div>
                    <p className="text-xs text-[#E4D9C7] mt-1">{product.deliveryTime}</p>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="mt-5 space-y-2">
                  {product.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[13px] text-[#C8BBA6]">
                      <Check className="w-4 h-4 text-[#D4AF6A] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Enquiry Actions + Supabase Callback Form */}
              <div className="mt-6 pt-5 border-t border-[#D4AF6A]/18 space-y-2.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B] text-[#090705] font-semibold text-xs uppercase tracking-[0.2em] shadow-[0_12px_36px_rgba(212,175,106,0.3)] hover:brightness-110 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enquire on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => setShowCallback((v) => !v)}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full border border-[#D4AF6A]/35 bg-[#17100A] hover:border-[#D4AF6A] text-[#F3DCA4] text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  {showCallback ? 'Hide Callback Form' : 'Request Showroom Callback'}
                </button>

                {showCallback && (
                  <form onSubmit={handleCallbackSubmit} className="pt-2 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        minLength={2}
                        autoComplete="name"
                        value={cbName}
                        onChange={(e) => setCbName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/28 text-base sm:text-xs text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none focus:border-[#D4AF6A]"
                      />
                      <input
                        type="tel"
                        required
                        minLength={7}
                        inputMode="tel"
                        autoComplete="tel"
                        value={cbPhone}
                        onChange={(e) => setCbPhone(e.target.value)}
                        placeholder="Phone number"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/28 text-base sm:text-xs text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none focus:border-[#D4AF6A]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={cbStatus === 'saving'}
                      className="w-full py-2.5 rounded-xl bg-[#D4AF6A]/20 hover:bg-[#D4AF6A]/30 border border-[#D4AF6A]/45 text-xs uppercase tracking-[0.18em] text-[#F3DCA4] disabled:opacity-60 cursor-pointer"
                    >
                      {cbStatus === 'saving' ? 'Saving Request…' : 'Save Callback Request'}
                    </button>
                    {cbStatus === 'saved' && (
                      <p className="flex items-center justify-center gap-1.5 text-xs text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Saved! Our Vizianagaram team will reach out shortly.
                      </p>
                    )}
                    {cbStatus === 'error' && (
                      <p className="text-center text-xs text-amber-300">
                        Could not save right now — please tap WhatsApp above for instant help.
                      </p>
                    )}
                  </form>
                )}

                <p className="text-center text-[11px] text-[#93826D]">
                  Custom dimensions, fabric upgrades &amp; bundle pricing available in showroom.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
