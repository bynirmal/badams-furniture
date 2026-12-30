import { motion } from 'framer-motion';
import { Award, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND } from '../config/brand';
import { assetUrl } from '../lib/assetUrl';

const PILLARS = [
  {
    icon: Award,
    title: 'Heirloom Craftsmanship',
    desc: 'Seasoned solid woods, precision joinery, and hand-rubbed walnut finishes built to endure decades.',
  },
  {
    icon: Compass,
    title: 'Bespoke Space Styling',
    desc: 'Tailored dimensions, fabrics, and finishes guided by our in-showroom specialists in Vizianagaram.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Local Heritage',
    desc: 'Transparent guidance, reliable delivery across Andhra Pradesh, and dedicated after-sales care.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32 overflow-hidden scroll-mt-16">
      {/* Warm ambient glow */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[480px] h-[480px] rounded-full bg-[#B8863B]/8 blur-[120px]" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Visual Collage */}
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl p-[1px] gold-border-animated shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
              <div className="relative rounded-[23px] overflow-hidden bg-[#140E09] aspect-[4/3]">
                <img
                  src={assetUrl('/images/about-showroom.jpg')}
                  alt="BADAM'S flagship luxury furniture showroom in Vizianagaram"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090705]/70 via-transparent to-transparent" />
              </div>
            </div>

            {/* Overlapping architectural detail plate */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="hidden sm:flex items-center gap-4 p-5 rounded-2xl glass-walnut border border-[#D4AF6A]/35 shadow-[0_20px_50px_rgba(0,0,0,0.6)] absolute -bottom-7 -right-5 max-w-[290px]"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#D4AF6A] to-[#8C6223] flex items-center justify-center shrink-0 text-[#090705]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif-luxury text-xl text-[#F3DCA4] leading-none">
                  Vizianagaram&apos;s
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#C8BBA6] mt-1.5">
                  Premier Luxury Showroom
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:pl-4"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-10 h-px bg-[#D4AF6A]" />
              <span className="text-[11px] uppercase tracking-[0.28em] text-[#D4AF6A]">
                Our Story
              </span>
            </div>

            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[54px] font-medium leading-[1.08] text-[#F6EFE2]">
              Crafted for Homes That{' '}
              <span className="italic text-gold-gradient">Inspire Calm</span>
            </h2>

            <p className="mt-6 text-[15.5px] sm:text-[16.5px] leading-[1.8] text-[#C8BBA6]">
              Located in the heart of {BRAND.city}, {BRAND.state}, <strong className="text-[#F6EFE2] font-medium">{BRAND.fullName}</strong> brings together architectural elegance, generous comfort, and enduring craftsmanship. Every sofa, bed, dining table, and storage piece is thoughtfully selected to turn everyday rooms into warm sanctuaries.
            </p>

            <p className="mt-4 text-[15px] leading-[1.8] text-[#A99B87]">
              From statement living rooms to serene master suites and executive home offices, our showroom curates rich dark walnut textures, breathable upholstery, and timeless silhouettes tailored for Indian families who value beauty that lasts.
            </p>

            {/* Pillars */}
            <div className="mt-9 space-y-5">
              {PILLARS.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + index * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 rounded-xl border border-[#D4AF6A]/28 bg-[#17100A] flex items-center justify-center shrink-0 text-[#D4AF6A] group-hover:bg-[#D4AF6A] group-hover:text-[#090705] transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-serif-luxury text-xl text-[#F6EFE2]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-[#A99B87] leading-relaxed mt-0.5">
                        {pillar.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
