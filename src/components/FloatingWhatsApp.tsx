import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../config/brand';

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={buildWhatsAppUrl(
        `Hello ${BRAND.fullName} (${BRAND.city}), I would like assistance choosing furniture for my home.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with BADAM'S Furniture"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.0, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
      style={{ bottom: 'max(1rem, env(safe-area-inset-bottom, 0px))' }}
      className="fixed right-4 sm:right-6 z-40 group flex items-center justify-center gap-2.5 w-13 h-13 sm:w-auto sm:h-auto sm:pl-4 sm:pr-5 sm:py-3.5 rounded-full bg-gradient-to-r from-[#B8863B] via-[#DFBC77] to-[#B8863B] text-[#090705] shadow-[0_14px_40px_rgba(212,175,106,0.38)] hover:brightness-110 transition-all"
    >
      <span className="absolute -inset-1 rounded-full bg-[#D4AF6A]/25 blur-md animate-pulse pointer-events-none" />
      <MessageCircle className="w-6 h-6 sm:w-5 sm:h-5 relative z-10 fill-current/15" />
      <span className="relative z-10 text-xs font-semibold uppercase tracking-[0.16em] hidden sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
}
