import {
  Component, ElementRef, HostListener, OnDestroy, ViewChild, ViewEncapsulation,
  afterNextRender, inject, signal
} from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { handleHashClick, initReveal } from './page';

function burst(n: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? inner : outer;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${pts.join(', ')})`;
}

/** v4 · Halftone Sticker Pop · Impeccable build. A gig poster for a workout. */
@Component({
  selector: 'gm-v4-halftone-sticker-impeccable',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent implements OnDestroy {
  readonly c = CONTENT;
  readonly menuOpen = signal(false);
  readonly openFaq = signal<number | null>(0);
  /** Marquee words: the brand tagline split on its separator. */
  readonly ticker = CONTENT.brand.tagline.split('·').map(w => w.trim());
  /** Starburst outline for badges (clip-path polygon, 18 spikes). */
  readonly burst = burst(18, 50, 41);
  /** Small fixed tilt per item, so the collage feels placed by hand, not random on every render. */
  readonly tilt = [-3, 2.5, -1.5, 3.5, -2.5, 1.5];

  @ViewChild('menuBtn') menuBtn?: ElementRef<HTMLButtonElement>;
  private host = inject(ElementRef<HTMLElement>);
  private teardown: () => void = () => {};

  constructor() {
    loadFonts('https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&display=swap');
    afterNextRender(() => {
      this.teardown = initReveal(this.host.nativeElement.querySelector('.v4') as HTMLElement);
    });
  }

  pad(i: number): string { return String(i + 1).padStart(2, '0'); }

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
    document.documentElement.style.overflow = '';
  }
}
