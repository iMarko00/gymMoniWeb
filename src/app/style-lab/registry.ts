import { Type } from '@angular/core';

export type Engine = 'impeccable' | 'taste';
export const ENGINES: Engine[] = ['impeccable', 'taste'];
export const ENGINE_LABEL: Record<Engine, string> = { impeccable: 'Impeccable', taste: 'Taste' };

export interface Direction { v: number; slug: string; name: string; }

export const DIRECTIONS: Direction[] = [
  { v: 1, slug: 'v1-compressed-editorial', name: 'Compressed Editorial Type' },
  { v: 2, slug: 'v2-motion-blur', name: 'Motion Blur Sport' },
  { v: 3, slug: 'v3-stippled-technical', name: 'Stippled Technical Sport' },
  { v: 4, slug: 'v4-halftone-sticker', name: 'Halftone Sticker Pop' }
];

type Loader = () => Promise<Type<unknown>>;

/** Each version is a lazily loaded standalone component named VersionComponent. */
export const LOADERS: Record<string, Loader> = {
  '1/impeccable': () => import('./v1-compressed-editorial/impeccable/version.component').then(m => m.VersionComponent),
  '1/taste': () => import('./v1-compressed-editorial/taste/version.component').then(m => m.VersionComponent),
  '2/impeccable': () => import('./v2-motion-blur/impeccable/version.component').then(m => m.VersionComponent),
  '2/taste': () => import('./v2-motion-blur/taste/version.component').then(m => m.VersionComponent),
  '3/impeccable': () => import('./v3-stippled-technical/impeccable/version.component').then(m => m.VersionComponent),
  '3/taste': () => import('./v3-stippled-technical/taste/version.component').then(m => m.VersionComponent),
  '4/impeccable': () => import('./v4-halftone-sticker/impeccable/version.component').then(m => m.VersionComponent),
  '4/taste': () => import('./v4-halftone-sticker/taste/version.component').then(m => m.VersionComponent)
};
