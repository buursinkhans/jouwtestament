// Main menu and footer (docs/03).
// The "Voor wie" items are generated from the segment data (ordered by priority).
import { segments } from '../data/segments';

export const voorWieItems = [...segments]
  .sort((a, b) => a.priority - b.priority)
  .map((segment) => ({
    label: segment.navLabel,
    sub: segment.navSub,
    href: `/voor-wie/${segment.slug}`,
  }));

export const mainNav = [
  { label: 'Invulboek', href: '/invulboek/' },
  { label: 'Testament', href: '/testament/' },
  { label: 'Tarieven', href: '/tarieven' },
  { label: 'Tips', href: '/tips' },
];

// The booklet leads (owner 2026-11-30); the check is the second action.
export const bookCta = { label: 'Bekijk de voorbeeldpagina’s', href: '/invulboek/#voorbeeldpagina' };
export const cta = { label: 'Start de check', href: '/check' };

export const footerMore = [
  { label: 'Invulboek', href: '/invulboek/' },
  { label: 'Check', href: '/check' },
  { label: 'Zelf regelen met de assistent', href: '/regel-het-zelf' },
  { label: 'Afspraak met een adviseur', href: '/afspraak' },
  { label: 'Hoe het werkt', href: '/hoe-het-werkt' },
  { label: 'Tarieven', href: '/tarieven' },
  { label: 'Testament', href: '/testament' },
  { label: 'Tips', href: '/tips' },
  { label: 'Veelgestelde vragen', href: '/veelgestelde-vragen' },
  { label: 'Over ons', href: '/over-ons' },
];

export const footerLegal = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Voorwaarden', href: '/voorwaarden' },
];
