import { Database, MessageCircle } from 'lucide-react';
import { Logo } from './Logo';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { CategoryId, CategoryInfo } from '../types';

interface FooterProps {
  categories: CategoryInfo[];
  dataSource: 'supabase' | 'fallback' | 'loading';
  onSelectCategory: (id: CategoryId) => void;
}

export function Footer({ categories, dataSource, onSelectCategory }: FooterProps) {
  return (
    <footer className="relative bg-[#070503] border-t border-[#D4AF6A]/18 pt-14 sm:pt-20 pb-24 sm:pb-10 pb-safe">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-[#D4AF6A]/14">
          <div className="sm:col-span-2 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#A99B87]">
              {BRAND.tagline} A luxury furniture showroom destination in {BRAND.city}, {BRAND.state}, curating timeless living room, bedroom, dining, storage, office, and decor pieces.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND.fullName}, I would like to enquire about your showroom collection.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D4AF6A]/40 bg-[#17100A] text-xs uppercase tracking-[0.2em] text-[#F3DCA4] hover:bg-[#D4AF6A] hover:text-[#090705] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Concierge
              </a>
              {dataSource === 'supabase' && (
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-emerald-300/80">
                  <Database className="w-3 h-3" /> Connected to Supabase
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-serif-luxury text-xl text-[#F3DCA4] mb-4">Collections</h4>
            <ul className="space-y-2.5">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="text-sm text-[#A99B87] hover:text-[#F6EFE2] transition-colors cursor-pointer text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif-luxury text-xl text-[#F3DCA4] mb-4">Navigate</h4>
            <ul className="space-y-2.5 text-sm text-[#A99B87]">
              <li><a href="#home" className="hover:text-[#F6EFE2] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#F6EFE2] transition-colors">About Us</a></li>
              <li><a href="#catalogue" className="hover:text-[#F6EFE2] transition-colors">Catalogue</a></li>
              <li><a href="#gallery" className="hover:text-[#F6EFE2] transition-colors">Gallery</a></li>
              <li><a href="#why-us" className="hover:text-[#F6EFE2] transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-[#F6EFE2] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif-luxury text-xl text-[#F3DCA4] mb-4">Showroom</h4>
            <p className="text-sm text-[#A99B87] leading-relaxed">
              {BRAND.city}, {BRAND.state}<br />
              {BRAND.country}
            </p>
            <p className="text-sm text-[#E4D9C7] mt-3">{BRAND.phoneDisplay}</p>
            <p className="text-xs text-[#93826D] mt-1 break-all">{BRAND.email}</p>
          </div>
        </div>

        <div className="pt-7 sm:pr-44 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#93826D] text-center sm:text-left">
          <p>© {new Date().getFullYear()} {BRAND.fullName}, {BRAND.city}. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase text-[10.5px] text-[#D4AF6A]/70">
            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
