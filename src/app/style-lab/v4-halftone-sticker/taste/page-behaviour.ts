import { Directive, HostListener } from '@angular/core';

/**
 * Shared page behaviour for a Style Lab version (taste engine). Copied into each version folder
 * so every folder stays self-contained.
 *
 * - Mobile menu: aria-expanded on the toggle, Esc closes and returns focus to the toggle.
 * - FAQ accordion: one boolean per question.
 * - In-page anchors: the app runs under <base href="/">, so a bare href="#id" would navigate to
 *   "/#id". Clicks on same-page anchors are handled here: scroll, move focus, update the hash.
 * - Ticker/marquee pause control (WCAG 2.2.2).
 */
@Directive()
export abstract class PageBehaviour {
  menuOpen = false;
  faqOpen: boolean[] = [];
  tickerPaused = false;

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  toggleFaq(i: number): void {
    this.faqOpen[i] = !this.faqOpen[i];
  }

  toggleTicker(): void {
    this.tickerPaused = !this.tickerPaused;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (!this.menuOpen) return;
    this.menuOpen = false;
    document.querySelector<HTMLElement>('[data-menu-toggle]')?.focus();
  }

  @HostListener('click', ['$event'])
  onClick(ev: MouseEvent): void {
    if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
    const a = (ev.target as Element | null)?.closest?.('a[href^="#"]');
    if (!a) return;
    ev.preventDefault();
    const id = (a.getAttribute('href') ?? '#').slice(1);
    this.menuOpen = false;
    const target = id ? document.getElementById(id) : null;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!target) {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    history.replaceState(null, '', `${location.pathname}${location.search}#${id}`);
  }
}
