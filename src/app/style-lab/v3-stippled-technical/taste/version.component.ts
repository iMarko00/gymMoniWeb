import { AfterViewInit, Component, ElementRef, OnDestroy, ViewEncapsulation, inject } from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { PageBehaviour } from './page-behaviour';

interface SpecRow { k: string; v: string; }

/**
 * v3 · Stippled Technical Sport · taste engine.
 * A training-science data sheet drawn by hand: bone paper, graphite stipple, cobalt annotation.
 * Hero: stippled figure slot centre-right with real HTML/SVG callouts that stay when the image lands.
 */
@Component({
  selector: 'gm-v3-stippled-technical-taste',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent extends PageBehaviour implements AfterViewInit, OnDestroy {
  c = CONTENT;
  private host = inject(ElementRef<HTMLElement>);
  private io?: IntersectionObserver;

  /**
   * Spec-sheet rows (Format / Ort / Fokus). Every value is lifted verbatim from the offer's
   * own body or claim in CONTENT; no new facts. Classes has no location in CONTENT, so "—".
   */
  readonly specs: SpecRow[][] = [
    [
      { k: 'Format', v: '1:1-Einheiten' },
      { k: 'Ort', v: 'Wien / Partnerstudios' },
      { k: 'Fokus', v: 'Kraft, Technik, Bodyweight Skills und Körperkontrolle' }
    ],
    [
      { k: 'Format', v: 'Individueller Plan' },
      { k: 'Ort', v: 'egal, wo du trainierst' },
      { k: 'Fokus', v: 'Check-ins, Videoanalyse und Anpassungen' }
    ],
    [
      { k: 'Format', v: 'Gruppentraining und Afroletics' },
      { k: 'Ort', v: '—' },
      { k: 'Fokus', v: 'Energie, Bewegung und Community' }
    ]
  ];

  constructor() {
    super();
    loadFonts(
      'https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap'
    );
    this.faqOpen = CONTENT.faq.items.map(() => false);
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  /** Step numbers tick once from 00 to their value on first entry. The final value is in the DOM from the start. */
  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const els = (this.host.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('[data-tick]');
    this.io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          this.io?.unobserve(e.target);
          this.tick(e.target as HTMLElement);
        }
      },
      { threshold: 0.6 }
    );
    els.forEach(el => this.io!.observe(el));
  }

  ngOnDestroy(): void {
    this.io?.disconnect();
  }

  private tick(el: HTMLElement): void {
    const target = Number(el.dataset['tick'] ?? '0');
    const width = (el.textContent ?? '').trim().length || 2;
    const start = performance.now();
    const dur = 520;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      el.textContent = String(Math.round(target * t)).padStart(width, '0');
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}
