import {
  Component, ElementRef, HostListener, OnDestroy, ViewChild, ViewEncapsulation,
  afterNextRender, inject, signal
} from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { handleHashClick, initReveal, reducedMotion } from './page';

/**
 * Spec-sheet rows for the three offers. Values are verbatim fragments of CONTENT.offers
 * (title, claim, body), only re-arranged into Format / Ort / Fokus. "—" means the content does not say.
 */
const SPECS: [string, string][][] = [
  [['Format', '1:1-Einheiten'], ['Ort', 'Wien / Partnerstudios'], ['Fokus', 'Kraft, Technik, Bodyweight Skills, Körperkontrolle']],
  [['Format', 'Individueller Plan'], ['Ort', 'egal, wo du trainierst'], ['Fokus', 'Check-ins, Videoanalyse, Anpassungen']],
  [['Format', 'Gruppentraining und Afroletics'], ['Ort', '—'], ['Fokus', 'Energie, Bewegung und Community']]
];

/** v3 · Stippled Technical Sport · Impeccable build. A training-science data sheet, drawn by hand. */
@Component({
  selector: 'gm-v3-stippled-technical-impeccable',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent implements OnDestroy {
  readonly c = CONTENT;
  readonly specs = SPECS;
  readonly menuOpen = signal(false);
  readonly openFaq = signal<number | null>(0);

  @ViewChild('menuBtn') menuBtn?: ElementRef<HTMLButtonElement>;
  private host = inject(ElementRef<HTMLElement>);
  private teardown: () => void = () => {};
  private tickIo?: IntersectionObserver;

  constructor() {
    loadFonts('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
    afterNextRender(() => {
      const root = this.host.nativeElement.querySelector('.v3') as HTMLElement;
      this.teardown = initReveal(root);
      this.initTicks(root);
    });
  }

  pad(i: number): string { return String(i + 1).padStart(2, '0'); }

  /** Numbers marked [data-tick] count up once when they enter the viewport. Final value is in the DOM from the start. */
  private initTicks(root: HTMLElement): void {
    if (reducedMotion() || !('IntersectionObserver' in window)) return;
    const run = (el: HTMLElement) => {
      const target = Number(el.dataset['tick']);
      const width = (el.textContent ?? '').length;
      const t0 = performance.now();
      const dur = 1100;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(target * eased)).padStart(width, '0');
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    this.tickIo = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (e.isIntersecting) { run(e.target as HTMLElement); this.tickIo?.unobserve(e.target); }
      }
    }, { threshold: 0.6 });
    root.querySelectorAll<HTMLElement>('[data-tick]').forEach(el => this.tickIo!.observe(el));
  }

  toggleMenu(): void { this.setMenu(!this.menuOpen()); }

  setMenu(open: boolean, returnFocus = false): void {
    this.menuOpen.set(open);
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (!open && returnFocus) this.menuBtn?.nativeElement.focus();
  }

  toggleFaq(i: number): void { this.openFaq.set(this.openFaq() === i ? null : i); }

  @HostListener('document:keydown.escape')
  onEsc(): void { if (this.menuOpen()) this.setMenu(false, true); }

  @HostListener('click', ['$event'])
  onClick(ev: MouseEvent): void {
    if (handleHashClick(ev) && this.menuOpen()) this.setMenu(false);
  }

  ngOnDestroy(): void {
    this.teardown();
    this.tickIo?.disconnect();
    document.documentElement.style.overflow = '';
  }
}
