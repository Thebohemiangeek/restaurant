/**
 * Single source of truth for the (fictional) restaurant's details.
 * Used by the UI and by the schema.org JSON-LD, so they can never drift apart.
 */

export const site = {
  name: 'Toomalie Day',
  tagline: 'A Wonderland tea room & kitchen',
  description:
    'Toomalie Day is a concept Wonderland-inspired tea room and kitchen in London: seasonal plates, endless pots of tea and an unbirthday every day. A portfolio project by Citron Red.',
  url: 'https://restaurantalia.netlify.app',
  email: 'hello@toomalie.example',
  phone: '+44 20 7946 0011',
  phoneDisplay: '020 7946 0011',
  address: {
    street: '11 Magical Street',
    locality: 'London',
    postcode: 'W1 0TD',
    country: 'GB',
  },
  priceRange: '££',
  cuisine: ['British', 'Brunch', 'Tea room', 'Vegetarian-friendly'],
  author: { name: 'Citron Red', url: 'https://www.citronred.com/' },
  repo: 'https://github.com/Thebohemiangeek/restaurant',
} as const;

export type DayCode = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';

export interface OpeningSlot {
  label: string;
  days: DayCode[];
  /** 24h "HH:MM", local London time */
  opens?: string;
  closes?: string;
  note?: string;
}

export const hours: OpeningSlot[] = [
  { label: 'Monday', days: ['Mo'], note: 'The Hatter is sleeping' },
  { label: 'Tuesday – Friday', days: ['Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '18:00' },
  { label: 'Saturday', days: ['Sa'], opens: '09:00', closes: '23:00', note: 'Supper club from 7pm' },
  { label: 'Sunday', days: ['Su'], opens: '09:00', closes: '17:00' },
];

export const nav = [
  { href: '/menu/', label: 'Menu' },
  { href: '/about/', label: 'Our story' },
  { href: '/visit/', label: 'Visit' },
] as const;

export const dayNames: Record<DayCode, string> = {
  Mo: 'Monday',
  Tu: 'Tuesday',
  We: 'Wednesday',
  Th: 'Thursday',
  Fr: 'Friday',
  Sa: 'Saturday',
  Su: 'Sunday',
};

export const formatPrice = (pence: number) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: pence % 100 === 0 ? 0 : 2,
  }).format(pence / 100);
