import { Component, ViewEncapsulation } from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { PageBehaviour } from './page-behaviour';

/**
 * v4 · Halftone Sticker Pop · taste engine.
 * A gig poster for a workout: lemon ground, ink halftone, pop-blue stickers with white die-cut
 * edges and hard offset shadows. Monika as a halftone cut-out sticker over a dot field.
 */
@Component({
  selector: 'gm-v4-halftone-sticker-taste',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent extends PageBehaviour {
  c = CONTENT;

  /** Rotation per sticker, so the collage reads hand-placed but stays deterministic. */
  readonly offerTilt = [-2.5, 1.8, -1.2];
  readonly benefitTilt = [-2, 1.5, -1, 2.2];
  readonly stepTilt = [-6, 4, -3, 5];
  readonly marquee = Array.from({ length: 8 }, () => CONTENT.brand.tagline);

  constructor() {
    super();
    loadFonts(
      'https://fonts.googleapis.com/css2?family=Bowlby+One&family=Rethink+Sans:wght@500;700;800&family=Space+Mono:wght@700&display=swap'
    );
    this.faqOpen = CONTENT.faq.items.map(() => false);
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
