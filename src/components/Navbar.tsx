import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, MessageCircle, Phone, Search, X } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

interface NavbarProps {
  onOpenSearch: () => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'collections', label: 'Collections', href: '#catalogue' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'why-us', label: 'Why Choose Us', href: '#why-us' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenSearch, activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${BRAND.name} Furniture Vizianagaram, I would like to enquire about your luxury furniture collection.`
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 pt-safe transition-all duration-500 ${
          scrolled
            ? 'bg-[#0C0805]/92 backdrop-blur-xl border-b border-[#D4AF6A]/18 shadow-[0_12px_40px_rgba(0,0,0,0.55)] py-2.5 sm:py-3'
            : 'bg-gradient-to-b from-[#090705]/90 via-[#090705]/45 to-transparent py-3.5 sm:py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#home" aria-label="BADAM'S Home" className="shrink-0 focus:outline-none">
            <Logo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-2 text-[12.5px] uppercase tracking-[0.2em] transition-colors duration-300 whitespace-nowrap ${
                    isActive ? 'text-[#F3DCA4]' : 'text-[#C8BBA6] hover:text-[#F6EFE2]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF6A] to-transparent"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="group flex items-center justify-center gap-2 h-10 w-10 md:w-auto md:px-3.5 rounded-full border border-[#D4AF6A]/28 bg-[#17100A]/70 hover:border-[#D4AF6A]/65 hover:bg-[#211710] text-[#F6EFE2] transition-all duration-300 cursor-pointer"
              aria-label="Search furniture catalogue"
            >
              <Search className="w-4 h-4 text-[#D4AF6A] group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline text-[11px] uppercase tracking-[0.18em] text-[#C8BBA6] group-hover:text-[#F6EFE2]">
                Search
              </span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 h-10 px-4 lg:px-5 rounded-full bg-gradient-to-r from-[#B8863B] via-[#D4AF6A] to-[#B8863B] text-[#090705] font-semibold text-[11.5px] uppercase tracking-[0.16em] hover:brightness-110 shadow-[0_6px_24px_rgba(212,175,106,0.28)] transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4 fill-current/15" />
              <span>Enquire</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden flex items-center justify-center w-10 h-10 rounded-full border border-[#D4AF6A]/32 bg-[#17100A]/75 text-[#F3DCA4] hover:border-[#D4AF6A] transition-colors cursor-pointer"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Slide-over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 32 }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              className="fixed top-0 right-0 bottom-0 w-[min(100vw,360px)] z-[71] glass-walnut border-l border-[#D4AF6A]/25 p-6 pt-safe pb-safe flex flex-col xl:hidden overflow-y-auto"
            >
              <div className="flex items-center justify-between pt-2 pb-5 border-b border-[#D4AF6A]/18">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="w-10 h-10 rounded-full border border-[#D4AF6A]/28 flex items-center justify-center text-[#F3DCA4] hover:bg-[#D4AF6A]/15 cursor-pointer shrink-0"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5 py-6 flex-1">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3.5 px-4 rounded-xl text-[14.5px] tracking-[0.16em] uppercase transition-all ${
                      activeSection === link.id
                        ? 'bg-[#D4AF6A]/14 text-[#F3DCA4] border border-[#D4AF6A]/35'
                        : 'text-[#C8BBA6] hover:bg-[#211710] hover:text-[#F6EFE2]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-[11px] font-serif-luxury text-[#D4AF6A]">0{idx + 1}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="space-y-3 pt-5 pb-3 border-t border-[#D4AF6A]/18">
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
                    className="inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#D4AF6A]/35 bg-[#17100A] text-[#F3DCA4] text-[11px] font-medium uppercase tracking-[0.16em]"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenSearch();
                    }}
                    className="inline-flex items-center justify-center gap-2 py-3 rounded-full border border-[#D4AF6A]/35 bg-[#17100A] text-[#F3DCA4] text-[11px] font-medium uppercase tracking-[0.16em] cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                    Search
                  </button>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 rounded-full bg-gradient-to-r from-[#B8863B] via-[#D4AF6A] to-[#B8863B] text-[#090705] font-semibold text-xs uppercase tracking-[0.2em]"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry
                </a>
                <p className="text-center text-[11px] text-[#93826D] tracking-wide">
                  {BRAND.city}, {BRAND.state} • {BRAND.phoneDisplay}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
