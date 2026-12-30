import { motion } from 'framer-motion';
import { Crown, HeadphonesIcon, Layers, MapPin, ShieldCheck, Truck } from 'lucide-react';

const REASONS = [
  {
    icon: Crown,
    title: 'Signature Luxury Curation',
    desc: 'Every collection is edited for proportion, visual warmth, and timeless appeal across contemporary and classic Indian homes.',
  },
  {
    icon: Layers,
    title: 'Finest Woods & Upholstery',
    desc: 'Kiln-seasoned walnut, teak, engineered hardwoods, high-resilience cushioning, and stain-resistant premium fabrics.',
  },
  {
    icon: ShieldCheck,
    title: 'Enduring Quality Assurance',
    desc: 'Each frame undergoes multi-stage inspection with solid warranty coverage up to 10 years on select hardwood ranges.',
  },
  {
    icon: MapPin,
    title: 'Vizianagaram Showroom Experience',
    desc: 'Touch finishes, test comfort, and compare wood stains in person with dedicated styling guidance at our flagship store.',
  },
  {
    icon: Truck,
    title: 'Safe Delivery & Assembly',
    desc: 'White-glove delivery and expert carpenter installation across Vizianagaram, Visakhapatnam, and neighboring towns.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Direct WhatsApp Concierge',
    desc: 'Instant dimensions, finish photos, custom sizing quotes, and order updates directly from our showroom advisors.',
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden scroll-mt-16">
      <div className="pointer-events-none absolute -bottom-24 left-1/4 w-[540px] h-[340px] rounded-full bg-[#B8863B]/7 blur-[120px]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-8 h-px bg-[#D4AF6A]" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF6A]">
              The BADAM&apos;S Difference
            </span>
            <span className="w-8 h-px bg-[#D4AF6A]" />
          </div>
          <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] text-[#F6EFE2]">
            Why Discerning Homes{' '}
            <span className="italic text-gold-gradient">Choose Us</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REASONS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.06 }}
                className="group p-7 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1B130C]/90 to-[#110C08]/90 border border-[#D4AF6A]/18 hover:border-[#D4AF6A]/55 shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-400"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-13 h-13 rounded-2xl bg-[#211710] border border-[#D4AF6A]/30 flex items-center justify-center text-[#D4AF6A] group-hover:bg-[#D4AF6A] group-hover:text-[#090705] transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-serif-luxury text-2xl text-[#D4AF6A]/35 group-hover:text-[#D4AF6A]/75 transition-colors">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif-luxury text-2xl text-[#F6EFE2] mb-2.5">
                  {item.title}
                </h3>
                <p className="text-[14px] leading-relaxed text-[#A99B87]">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
