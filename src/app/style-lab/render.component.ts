import { Component, Input, OnChanges, Type } from '@angular/core';
import { NgComponentOutlet } from '@angular/common';
import { DIRECTIONS, LOADERS } from './registry';

/** /style-lab/render/:v/:engine renders exactly one version, full page, inside an iframe. */
@Component({
  selector: 'lab-render',
  standalone: true,
  imports: [NgComponentOutlet],
  template: `
    @if (cmp) { <ng-container *ngComponentOutlet="cmp" /> }
    @if (error) { <p style="font:14px monospace;padding:24px">{{ error }}</p> }
  `
})
export class RenderComponent implements OnChanges {
  @Input() v = '';
  @Input() engine = '';
  cmp: Type<unknown> | null = null;
  error = '';

  async ngOnChanges(): Promise<void> {
    const loader = LOADERS[`${this.v}/${this.engine}`];
    if (!loader) { this.error = `Unknown version ${this.v}/${this.engine}`; return; }
    const d = DIRECTIONS.find(x => String(x.v) === this.v);
    document.title = `${this.v} ${d?.name ?? ''} · ${this.engine}`;
    this.cmp = await loader();
  }
}
