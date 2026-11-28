import { Component, ViewEncapsulation } from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { PageBehaviour } from './page-behaviour';

/**
 * v1 · Compressed Editorial Type · taste engine.
 * A sports-magazine feature: ultra-condensed poster caps, a 12-column hairline grid,
 * mono issue numbering, one vermilion word. Knockout headline over a B/W portrait slot.
 */
@Component({
  selector: 'gm-v1-compressed-editorial-taste',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent extends PageBehaviour {
  c = CONTENT;

  /** Headline lines; the last word of the last line is the one vermilion word. */
  readonly lines = CONTENT.hero.headline.map((line, i, all) => {
    if (i !== all.length - 1) return { lead: line, accent: '' };
    const cut = line.lastIndexOf(' ');
    return { lead: line.slice(0, cut + 1), accent: line.slice(cut + 1) };
  });

  readonly ticker = [
    CONTENT.brand.tagline,
    CONTENT.hero.note,
    '48.2082° N, 16.3738° E',
    CONTENT.cta.eyebrow
  ];

  constructor() {
    super();
    loadFonts(
      'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600;700&display=swap'
    );
    this.faqOpen = CONTENT.faq.items.map(() => false);
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }
}
