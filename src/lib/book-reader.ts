// Page turning for the booklet on the homepage. Pages are numbered from the cover (0);
// spread s shows page 2s - 1 on the left and 2s on the right.
import { track } from './analytics.ts';

export const START_SPREAD = 3;

/** Position of a leaf: turned leaves lie on the left, the rest on the right, stacked in order. */
export const leafTransform = (leaf: number, spread: number, leaves: number) =>
  leaf < spread ? `translateZ(${leaf}px) rotateY(-180deg)` : `translateZ(${leaves - leaf}px) rotateY(0deg)`;

/** The page a tab opens on a phone: the first page of that part (the contents page for tab 1). */
export const firstPageOf = (spread: number) => (spread === 1 ? 2 : Math.max(0, 2 * spread - 1));

export const isPageVisible = (page: number, current: number, single: boolean) =>
  single ? page === current : Math.ceil(page / 2) === Math.ceil(current / 2);

export function initBookReader(root: HTMLElement) {
  const all = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
  const names: string[] = JSON.parse(root.dataset.names ?? '[]');
  const spreads: string[] = JSON.parse(root.dataset.spreads ?? '[]');
  const leaves = all('[data-leaf]');
  const pages = all('[data-page]');
  const tabs = all('[data-spread]');
  const arrows = all<HTMLButtonElement>('[data-turn]');
  const frame = root.querySelector<HTMLElement>('[data-spread-frame]')!;
  const leftBoard = root.querySelector<HTMLElement>('[data-left-board]')!;
  const status = root.querySelector<HTMLElement>('[data-reader-status]')!;
  const viewport = root.querySelector<HTMLElement>('[data-viewport]')!;
  const phone = window.matchMedia('(max-width:760px)');
  const last = names.length - 1;
  let current = 2 * START_SPREAD;
  let used = false;

  const render = () => {
    const single = phone.matches;
    const spread = Math.ceil(current / 2);
    leaves.forEach((leaf, index) => { leaf.style.transform = leafTransform(index, spread, leaves.length); });
    pages.forEach((page) => page.setAttribute('aria-hidden', String(!isPageVisible(Number(page.dataset.page), current, single))));
    tabs.forEach((tab, index) => tab.setAttribute('aria-pressed', String(index === spread)));
    // The closed booklet is centred; on a phone the frame slides to the left or right page.
    frame.style.transform = `translateX(${single ? (current % 2 ? 0 : -50) : spread === 0 ? -25 : 0}%)`;
    leftBoard.style.opacity = spread > 0 ? '1' : '0';
    arrows.forEach((arrow) => { arrow.disabled = arrow.dataset.turn === '-1' ? current === 0 : current >= last; });
    const text = single ? names[current] : spreads[spread];
    if (status.textContent !== text) status.textContent = text;
  };

  const go = (page: number) => {
    current = Math.min(last, Math.max(0, page));
    render();
    if (used) return;
    used = true;
    track('book_pages_turned');
  };
  const turn = (step: number) => go(phone.matches ? current + step : 2 * (Math.ceil(current / 2) + step));

  arrows.forEach((arrow) => arrow.addEventListener('click', () => turn(Number(arrow.dataset.turn))));
  tabs.forEach((tab, index) => tab.addEventListener('click', () => go(phone.matches ? firstPageOf(index) : 2 * index)));

  let touchX = 0;
  viewport.addEventListener('touchstart', (event) => { touchX = event.changedTouches[0].clientX; }, { passive: true });
  viewport.addEventListener('touchend', (event) => {
    const moved = event.changedTouches[0].clientX - touchX;
    if (Math.abs(moved) > 45) turn(moved < 0 ? 1 : -1);
  }, { passive: true });

  const fit = () => {
    const spread = Math.ceil(current / 2);
    current = phone.matches ? Math.max(0, 2 * spread - 1) : 2 * spread;
    render();
  };
  phone.addEventListener('change', fit);
  fit();
}
