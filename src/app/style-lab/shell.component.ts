import { Component, DestroyRef, HostListener, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { DIRECTIONS, ENGINES, ENGINE_LABEL, Engine } from './registry';

type View = 'split' | Engine;
const VIEWS: { id: View; label: string; key: string }[] = [
  { id: 'split', label: 'Split', key: 'S' },
  { id: 'impeccable', label: 'Impeccable', key: 'I' },
  { id: 'taste', label: 'Taste', key: 'T' }
];

/** /style-lab: compare Impeccable vs Taste per direction. Dev builds only. */
@Component({
  selector: 'lab-shell',
  standalone: true,
  template: `
    <header class="bar" role="toolbar" aria-label="Style Lab">
      <span class="brand">Style Lab</span>
      <nav class="tabs" aria-label="Richtung">
        @for (d of directions; track d.v) {
          <button type="button" [class.on]="d.v === v" [attr.aria-pressed]="d.v === v" (click)="set({ v: d.v })"
                  [title]="'Taste ' + d.v">
            <span class="k">{{ d.v }}</span> {{ d.name }}
          </button>
        }
      </nav>
      <div class="group" aria-label="Ansicht">
        @for (o of views; track o.id) {
          <button type="button" [class.on]="o.id === view" [attr.aria-pressed]="o.id === view" (click)="set({ view: o.id })"
                  [title]="'Taste ' + o.key">{{ o.label }}</button>
        }
      </div>
      <label class="sync" [class.disabled]="view !== 'split'">
        <input type="checkbox" [checked]="sync" [disabled]="view !== 'split'" (change)="set({ sync: !sync })"> Sync scroll
      </label>
    </header>

    <main class="stage" [class.split]="view === 'split'">
      @for (e of shownEngines; track key(e)) {
        <section class="pane">
          <iframe [src]="src(e)" [title]="label(e)" (load)="onFrameLoad($event, e)"></iframe>
          <span class="tag" aria-hidden="true">{{ engineLabel[e] }} · {{ current.name }}</span>
        </section>
      }
    </main>
  `,
  styles: [`
    :host { --bar: 40px; position: fixed; inset: 0; display: block; background: #e7e7e5; color: #1b1b1b;
      font: 12px/1 ui-monospace, SFMono-Regular, Menlo, monospace; }
    .bar { position: fixed; inset: 0 0 auto 0; height: var(--bar); z-index: 10; display: flex; align-items: center; gap: 14px;
      padding: 0 10px; background: #fafaf9; border-bottom: 1px solid #cfcfcc; overflow-x: auto; white-space: nowrap; }
    .brand { font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
    .tabs, .group { display: flex; gap: 2px; }
    button { font: inherit; color: inherit; background: transparent; border: 1px solid transparent; padding: 6px 8px; cursor: pointer; }
    button:hover { border-color: #cfcfcc; }
    button.on { background: #1b1b1b; color: #fafaf9; }
    .k { opacity: .55; }
    button.on .k { opacity: .8; }
    .group { margin-left: auto; border-left: 1px solid #cfcfcc; padding-left: 12px; }
    .sync { display: flex; align-items: center; gap: 6px; cursor: pointer; }
    .sync.disabled { opacity: .4; cursor: default; }
    :focus-visible { outline: 2px solid #1b1b1b; outline-offset: 2px; }
    .stage { position: absolute; inset: var(--bar) 0 0 0; display: grid; grid-template-columns: 1fr; }
    .stage.split { grid-template-columns: 1fr 1fr; gap: 2px; background: #1b1b1b; }
    .pane { position: relative; min-width: 0; }
    iframe { display: block; width: 100%; height: 100%; border: 0; background: #fff; }
    .tag { position: absolute; left: 8px; bottom: 8px; padding: 4px 6px; background: rgba(20,20,20,.82); color: #fafaf9;
      font-size: 11px; pointer-events: none; }
  `]
})
export class ShellComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  private destroyRef = inject(DestroyRef);

  directions = DIRECTIONS;
  views = VIEWS;
  engineLabel = ENGINE_LABEL;

  v = 1;
  view: View = 'split';
  sync = true;

  private urls = new Map<string, SafeResourceUrl>();
  private frames = new Map<Engine, Window>();
  private syncing = false;

  get current() { return DIRECTIONS.find(d => d.v === this.v)!; }
  get shownEngines(): Engine[] { return this.view === 'split' ? ENGINES : [this.view]; }

  ngOnInit(): void {
    document.title = 'GymMoni Style Lab';
    const sub = this.route.queryParamMap.subscribe(p => {
      const v = Number(p.get('v'));
      this.v = DIRECTIONS.some(d => d.v === v) ? v : 1;
      const view = p.get('view') as View;
      this.view = VIEWS.some(x => x.id === view) ? view : 'split';
      this.sync = p.get('sync') !== '0';
    });
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }

  key(e: Engine): string { return `${this.v}/${e}`; }
  label(e: Engine): string { return `${ENGINE_LABEL[e]}: ${this.current.name}`; }

  src(e: Engine): SafeResourceUrl {
    const k = this.key(e);
    if (!this.urls.has(k)) this.urls.set(k, this.sanitizer.bypassSecurityTrustResourceUrl(`/style-lab/render/${this.v}/${e}`));
    return this.urls.get(k)!;
  }

  set(patch: { v?: number; view?: View; sync?: boolean }): void {
    const next = { v: patch.v ?? this.v, view: patch.view ?? this.view, sync: patch.sync ?? this.sync };
    this.router.navigate([], { queryParams: { v: next.v, view: next.view, sync: next.sync ? 1 : 0 }, replaceUrl: true });
  }

  onFrameLoad(ev: Event, e: Engine): void {
    const win = (ev.target as HTMLIFrameElement).contentWindow;
    if (!win) return;
    this.frames.set(e, win);
    win.addEventListener('scroll', () => this.mirror(e), { passive: true });
    // Forward lab shortcuts while focus is inside a version.
    win.addEventListener('keydown', (k: KeyboardEvent) => this.onKey(k));
  }

  private mirror(from: Engine): void {
    if (!this.sync || this.view !== 'split' || this.syncing) return;
    const src = this.frames.get(from);
    const other = this.frames.get(from === 'impeccable' ? 'taste' : 'impeccable');
    if (!src || !other) return;
    const se = src.document.scrollingElement!, oe = other.document.scrollingElement!;
    const ratio = se.scrollTop / Math.max(1, se.scrollHeight - src.innerHeight);
    this.syncing = true;
    other.scrollTo({ top: ratio * (oe.scrollHeight - other.innerHeight), behavior: 'instant' as ScrollBehavior });
    requestAnimationFrame(() => (this.syncing = false));
  }

  @HostListener('window:keydown', ['$event'])
  onKey(k: KeyboardEvent): void {
    if (k.metaKey || k.ctrlKey || k.altKey) return;
    const t = k.target as HTMLElement | null;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    const key = k.key.toUpperCase();
    if (/^[1-4]$/.test(key)) { this.set({ v: Number(key) }); k.preventDefault(); return; }
    const view = VIEWS.find(x => x.key === key);
    if (view) { this.set({ view: view.id }); k.preventDefault(); }
  }
}
