import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';
import { submitEnquiry } from '../lib/catalogApi';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Living Room Furniture');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'saved' | 'whatsapp-only'>('idle');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');

    const composed = `Hello ${BRAND.fullName} (${BRAND.city}),\n\nName: ${name}\nPhone: ${phone}\nInterested In: ${interest}\nMessage: ${message || 'Please share showroom catalogue details & consultation slots.'}`;
    const waUrl = buildWhatsAppUrl(composed);
    setLastWhatsappUrl(waUrl);

    const dbRes = await submitEnquiry({
      customerName: name,
      phone,
      interest,
      message,
      source: 'contact_form',
    });

    setSubmitting(false);
    setStatus(dbRes.ok ? 'saved' : 'whatsapp-only');

    // Open WhatsApp smoothly for immediate concierge chat
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    if (dbRes.ok) {
      setName('');
      setPhone('');
      setMessage('');
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32 bg-[#0D0906] border-t border-[#D4AF6A]/14 scroll-mt-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Showroom Information */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span className="w-8 sm:w-10 h-px bg-[#D4AF6A]" />
              <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.26em] text-[#D4AF6A]">
                Visit Our Showroom
              </span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-medium leading-[1.08] text-[#F6EFE2]">
              Experience Luxury in{' '}
              <span className="italic text-gold-gradient">Vizianagaram</span>
            </h2>

            <p className="mt-4 sm:mt-5 text-[14.5px] sm:text-[15px] leading-relaxed text-[#A99B87]">
              Step into our flagship showroom to explore live room vignettes, compare solid walnut stains, and receive tailored advice from our furniture specialists.
            </p>

            <div className="mt-7 sm:mt-9 space-y-3.5 sm:space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#16100A] border border-[#D4AF6A]/18">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF6A]/12 border border-[#D4AF6A]/28 flex items-center justify-center text-[#D4AF6A] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A]">Showroom Address</p>
                  <p className="text-sm text-[#E4D9C7] mt-1 leading-relaxed">{BRAND.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#16100A] border border-[#D4AF6A]/18">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF6A]/12 border border-[#D4AF6A]/28 flex items-center justify-center text-[#D4AF6A] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A]">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${BRAND.phoneDisplay.replace(/\s+/g, '')}`}
                    className="block text-sm text-[#E4D9C7] hover:text-[#F3DCA4] mt-1"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl(`Hello ${BRAND.name} Furniture Vizianagaram, I would like to schedule a showroom visit.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-[#F3DCA4] hover:underline mt-1"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> Chat directly on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#16100A] border border-[#D4AF6A]/18">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF6A]/12 border border-[#D4AF6A]/28 flex items-center justify-center text-[#D4AF6A] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A]">Email Concierge</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="block text-sm text-[#E4D9C7] hover:text-[#F3DCA4] mt-1 break-all"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#16100A] border border-[#D4AF6A]/18">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#D4AF6A]/12 border border-[#D4AF6A]/28 flex items-center justify-center text-[#D4AF6A] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="w-full">
                  <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A]">Opening Hours</p>
                  <div className="mt-1 space-y-1">
                    {BRAND.hours.map((h) => (
                      <p key={h.day} className="text-sm text-[#E4D9C7] flex justify-between gap-4">
                        <span className="text-[#A99B87]">{h.day}</span>
                        <span className="text-right">{h.time}</span>
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Luxury Enquiry Form (wired to Supabase + WhatsApp) */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-7"
          >
            <div className="rounded-[24px] sm:rounded-[28px] p-[1px] bg-gradient-to-br from-[#F3DCA4]/40 via-[#D4AF6A]/20 to-[#8C6223]/35 shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
              <form
                onSubmit={handleSubmit}
                className="rounded-[23px] sm:rounded-[27px] bg-gradient-to-br from-[#1B130C] to-[#110C08] p-5 sm:p-10 space-y-5 sm:space-y-6"
              >
                <div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#F6EFE2]">
                    Request a Personal Consultation
                  </h3>
                  <p className="text-sm text-[#A99B87] mt-1.5 leading-relaxed">
                    Your enquiry is securely saved for our Vizianagaram showroom team and opens WhatsApp for an instant reply.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A] mb-2">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/24 text-base sm:text-sm text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A] mb-2">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      minLength={7}
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/24 text-base sm:text-sm text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none focus:border-[#D4AF6A]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-interest" className="block text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A] mb-2">
                    Collection of Interest
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/24 text-base sm:text-sm text-[#F6EFE2] focus:outline-none focus:border-[#D4AF6A]"
                  >
                    <option>Living Room Furniture</option>
                    <option>Bedroom Furniture</option>
                    <option>Dining Room Furniture</option>
                    <option>Storage Furniture</option>
                    <option>Office Furniture</option>
                    <option>Home Furniture &amp; Decor</option>
                    <option>Complete Home Package</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-[10.5px] uppercase tracking-[0.22em] text-[#D4AF6A] mb-2">
                    Tell Us About Your Space
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Mention preferred wood finishes, room dimensions, seating capacity, or preferred visit time..."
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0E0906] border border-[#D4AF6A]/24 text-base sm:text-sm text-[#F6EFE2] placeholder:text-[#7A6B59] focus:outline-none focus:border-[#D4AF6A] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 sm:px-8 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B] text-[#090705] font-semibold text-xs uppercase tracking-[0.2em] shadow-[0_14px_40px_rgba(212,175,106,0.3)] hover:brightness-110 disabled:opacity-65 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? 'Saving Enquiry…' : 'Send Enquiry via WhatsApp'}
                </button>

                {status === 'saved' && (
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-center text-xs text-emerald-300">
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      Enquiry saved to showroom database.
                    </span>
                    {lastWhatsappUrl && (
                      <a
                        href={lastWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F3DCA4] underline"
                      >
                        Open WhatsApp
                      </a>
                    )}
                  </div>
                )}

                {status === 'whatsapp-only' && lastWhatsappUrl && (
                  <p className="text-center text-xs text-[#F3DCA4]">
                    Opening WhatsApp —{' '}
                    <a
                      href={lastWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      tap here if it didn&apos;t open automatically
                    </a>
                    .
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
