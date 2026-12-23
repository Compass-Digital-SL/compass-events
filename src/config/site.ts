/**
 * Business details. Everything set to null is unknown and shows a labelled
 * placeholder (or nothing) on the site. Replace null with the real value.
 */
export const site = {
  name: 'Compass Events',
  url: 'https://compass-events-three.vercel.app',
  tagline: 'Make every moment matter.',
  description:
    'Event management and production for Sri Lanka: one team for the idea, the planning and the show.',
  contact: {
    email: null as string | null,
    phone: null as string | null,
    /** Digits only, with country code, for example 94XXXXXXXXX. Turns on the WhatsApp links. */
    whatsapp: null as string | null,
    address: null as string | null,
    hours: null as string | null,
  },
  social: {
    Instagram: null as string | null,
    Facebook: null as string | null,
    LinkedIn: null as string | null,
    YouTube: null as string | null,
  },
} as const;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/experiences', label: 'Event Experiences' },
  { href: '/work', label: 'Our Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];
