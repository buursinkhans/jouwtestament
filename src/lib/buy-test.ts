// Demand test on the homepage: buy button → "Sorry" → optional e-mail address.
// Analytics get the chosen variant only, never the address.
import { track } from './analytics.ts';

type Variant = 'single' | 'duo';
type Step = 'shop' | 'sorry' | 'thanks';
const clickEvents = { single: 'book_buy_single_clicked', duo: 'book_buy_duo_clicked' } as const;

export const errorText = (status: number) =>
  status === 400 ? 'Controleer je e-mailadres en probeer het opnieuw.'
  : status === 429 ? 'Probeer het over een minuut opnieuw.'
  : 'Het lukte niet om je adres te bewaren. Probeer het later opnieuw.';

export function initBuyTest(root: HTMLElement) {
  const steps = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
  const tracked = new Set<string>();
  const once = (event: Parameters<typeof track>[0]) => {
    if (tracked.has(event)) return;
    tracked.add(event);
    track(event);
  };
  let variant: Variant = 'single';

  const show = (name: Step) => {
    steps.forEach((step) => { step.hidden = step.dataset.step !== name; });
    const step = steps.find((item) => item.dataset.step === name);
    step?.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    (root.closest('section') ?? root).scrollIntoView({ block: 'start' });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      once('book_price_viewed');
      observer.disconnect();
    });
    const button = root.querySelector('[data-buy]');
    if (button) observer.observe(button);
  }

  root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((button) => button.addEventListener('click', () => {
    variant = button.dataset.buy === 'duo' ? 'duo' : 'single';
    once('book_price_viewed'); // whoever clicks has seen the price
    once(clickEvents[variant]);
    root.querySelector('[data-chosen]')!.textContent = button.dataset.choice ?? '';
    show('sorry');
  }));
  root.querySelectorAll('[data-back]').forEach((button) => button.addEventListener('click', () => show('shop')));

  const form = root.querySelector<HTMLFormElement>('[data-notify-form]');
  if (!form) return;
  const email = form.querySelector<HTMLInputElement>('[name=email]')!;
  const error = form.querySelector<HTMLElement>('[data-notify-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  // The same id on a retry lets the server recognise a repeated request.
  let submissionId = '';
  let lastKey = '';

  const fail = (text: string, invalid = false) => {
    error.textContent = text;
    email.setAttribute('aria-invalid', String(invalid));
    if (invalid) email.focus();
  };
  email.addEventListener('input', () => fail(''));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    if (!email.checkValidity()) {
      fail('Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl.', true);
      return;
    }
    const data = new FormData(form);
    const payload = { kind: 'book', variant, email: email.value.trim(), website: data.get('website'), contact: true };
    const key = JSON.stringify(payload);
    if (key !== lastKey) {
      submissionId = crypto.randomUUID();
      lastKey = key;
    }
    submit.disabled = true;
    fail('');
    try {
      const response = await fetch('/api/book-validation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, id: submissionId }),
        signal: AbortSignal.timeout(24_000),
      });
      if (!response.ok) {
        fail(errorText(response.status), response.status === 400);
        return;
      }
      if ((await response.json()).ok !== true) throw new Error('missing confirmation');
      once('book_notify_submitted');
      form.reset();
      lastKey = '';
      show('thanks');
    } catch {
      fail(errorText(0));
    } finally {
      submit.disabled = false;
    }
  });
}
