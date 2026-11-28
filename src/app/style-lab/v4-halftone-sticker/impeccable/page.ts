/** Page behaviour shared by this version only: hash links, reveal-on-scroll, reduced motion. */

export function reducedMotion(): boolean {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Reveal elements marked [data-reveal] when they enter the viewport.
 * Content is visible by default: the hidden pre-state only exists under `.is-motion`,
 * which is set here and only when motion is allowed and IntersectionObserver exists.
 */
export function initReveal(root: HTMLElement): () => void {
  if (reducedMotion() || !('IntersectionObserver' in window)) return () => {};
  const els = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
  const io = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
  );
  root.classList.add('is-motion');
  els.forEach(el => io.observe(el));
  // Safety net: never leave anything hidden if the observer stalls.
  const t = window.setTimeout(() => els.forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight) el.classList.add('is-in');
  }), 2500);
  return () => { io.disconnect(); clearTimeout(t); };
}

/** In-page anchors (base href is "/", so plain #hash links would leave the iframe route). */
export function handleHashClick(ev: MouseEvent): boolean {
  if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey) return false;
  const a = (ev.target as Element | null)?.closest?.('a');
  const href = a?.getAttribute('href');
  if (!href || !href.startsWith('#')) return false;
  ev.preventDefault();
  const target = document.getElementById(href.slice(1));
  const behavior: ScrollBehavior = reducedMotion() ? 'auto' : 'smooth';
  if (!target) { window.scrollTo({ top: 0, behavior }); return true; }
  if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
  target.scrollIntoView({ behavior, block: 'start' });
  target.focus({ preventScroll: true });
  return true;
}
