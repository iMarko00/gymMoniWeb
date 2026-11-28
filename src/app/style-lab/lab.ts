import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterOutlet, withComponentInputBinding } from '@angular/router';
import { provideZoneChangeDetection } from '@angular/core';
import { ShellComponent } from './shell.component';
import { RenderComponent } from './render.component';

@Component({ selector: 'lab-root', standalone: true, imports: [RouterOutlet], template: '<router-outlet />' })
class LabRootComponent {}

/** Separate dev-only app for /style-lab. The live homepage (AppComponent) is untouched. */
export function bootstrapLab(): void {
  // The site's global stylesheet and fonts must not leak into the lab or any version.
  document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]').forEach(l => (l.disabled = true));
  document.querySelectorAll('style').forEach(s => {
    if (s.textContent?.includes('--cream')) s.remove();
  });
  document.querySelector('meta[name="theme-color"]')?.remove();
  document.querySelector('app-root')?.replaceWith(document.createElement('lab-root'));

  bootstrapApplication(LabRootComponent, {
    providers: [
      provideZoneChangeDetection({ eventCoalescing: true }),
      provideRouter(
        [
          { path: 'style-lab', component: ShellComponent },
          { path: 'style-lab/render/:v/:engine', component: RenderComponent },
          { path: '**', redirectTo: 'style-lab' }
        ],
        withComponentInputBinding()
      )
    ]
  }).catch(err => console.error(err));
}
