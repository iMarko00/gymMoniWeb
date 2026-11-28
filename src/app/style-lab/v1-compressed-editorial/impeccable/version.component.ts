import {
  Component, ElementRef, HostListener, OnDestroy, ViewChild, ViewEncapsulation,
  afterNextRender, inject, signal
} from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { handleHashClick, initReveal } from './page';

/** v1 · Compressed Editorial Type · Impeccable build. A sports-magazine feature on a coach. */
@Component({
  selector: 'gm-v1-compressed-editorial-impeccable',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent implements OnDestroy {
  readonly c = CONTENT;
  readonly menuOpen = signal(false);
  readonly openFaq = signal<number | null>(0);
  /** Decorative issue line for the ticker, built only from approved labels. */
  readonly ticker = [
    CONTENT.brand.tagline,
    CONTENT.hero.note,
    '48.2082° N, 16.3738° E',
    CONTENT.cta.eyebrow
  ];

  @ViewChild('menuBtn') menuBtn?: ElementRef<HTMLButtonElement>;
  private host = inject(ElementRef<HTMLElement>);
  private teardown: () => void = () => {};

  constructor() {
    loadFonts('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=Familjen+Grotesk:wght@400;500;600&family=DM+Mono:wght@400;500&display=swap');
    afterNextRender(() => {
      this.teardown = initReveal(this.host.nativeElement.querySelector('.v1') as HTMLElement);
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
