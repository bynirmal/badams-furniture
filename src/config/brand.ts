export const BRAND = {
  name: "BADAM'S",
  fullName: "BADAM'S Furniture Store",
  tagline: 'Furniture for a Better Life.',
  city: 'Vizianagaram',
  state: 'Andhra Pradesh',
  country: 'India',
  address: "BADAM'S Flagship Showroom, Main Road, Vizianagaram, Andhra Pradesh 535002, India",
  phoneDisplay: '+91 98765 43210',
  /** Replace with BADAM'S official WhatsApp number (digits only with country code). */
  whatsappNumber: '919876543210',
  email: 'concierge@badamsfurniture.in',
  hours: [
    { day: 'Mon – Sat', time: '10:00 AM – 9:00 PM' },
    { day: 'Sunday', time: '10:30 AM – 8:30 PM' },
  ],
  established: 'Vizianagaram Flagship',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatINR(price: number | null): string {
  if (price === null) return 'Price on Request';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}
