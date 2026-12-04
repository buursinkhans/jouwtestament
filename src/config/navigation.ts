// Main menu and footer (docs/03).
// The "Voor wie" items are generated from the segment data (ordered by priority).
import { segments } from '../data/segments';
import { bookFormsEnabled } from './book';

export const voorWieItems = [...segments]
  .sort((a, b) => a.priority - b.priority)
  .map((segment) => ({
    label: segment.navLabel,
    sub: segment.navSub,
    href: `/voor-wie/${segment.slug}`,
  }));

// Owner 2026-12-05: the site tests demand for the booklet. Other pages keep their URLs
// but are left out of the menu and footer until that test is done.
export const mainNav = [
  { label: 'Het boekje', href: '/invulboek/' },
  { label: 'Schrijfhulp', href: '/mijn-woorden-voor-later/' },
  { label: 'Vragen', href: '/#vragen' },
];

export const bookCta = { label: 'Bekijk de voorbeeldpagina’s', href: '/invulboek/#voorbeeldpagina' };
// Only promise reserving when the form is switched on.
export const headerCta = bookFormsEnabled ? { label: 'Reserveer', href: '/#reserveren' } : bookCta;
// Still used by the parked pages.
export const cta = { label: 'Start de check', href: '/check' };

export const footerMore = [
  ...mainNav,
  { label: 'Over ons', href: '/over-ons' },
];

export const footerLegal = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Voorwaarden', href: '/voorwaarden' },
];
