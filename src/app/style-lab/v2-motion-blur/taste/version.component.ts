import { Component, ViewEncapsulation } from '@angular/core';
import { CONTENT } from '../../content';
import { loadFonts } from '../../shared/fonts';
import { PageBehaviour } from './page-behaviour';

/**
 * v2 · Motion Blur Sport · taste engine.
 * A dark gym at night: full-bleed blurred hero, slanted italic caps on the darkest area,
 * ~6° diagonal cuts, staggered offers, a horizontal step track with speed lines.
 */
@Component({
  selector: 'gm-v2-motion-blur-taste',
  standalone: true,
  templateUrl: './version.component.html',
  styleUrl: './version.component.css',
  encapsulation: ViewEncapsulation.None
})
export class VersionComponent extends PageBehaviour {
  c = CONTENT;

  constructor() {
    super();
    loadFonts(
      'https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,62..125,400..900;1,62..125,400..900&family=JetBrains+Mono:wght@500&display=swap'
    );
    this.faqOpen = CONTENT.faq.items.map(() => false);
  }

  pad(n: number): string {
    return String(n).padStart(2, '0');
  }

  /** "Technik statt blindem Wiederholen" → "TECHNIK", used as the tracked label "01 / TECHNIK". */
  firstWord(s: string): string {
    return s.split(/\s+/)[0].replace(/[^\p{L}\d]/gu, '');
  }
}
