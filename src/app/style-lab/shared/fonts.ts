/**
 * Load a Google Fonts stylesheet into the current document (each version renders in its own
 * iframe, so fonts never leak between versions). Call once from the version's constructor.
 */
export function loadFonts(href: string): void {
  if (document.querySelector(`link[data-lab-font="${href}"]`)) return;
  for (const origin of ['https://fonts.googleapis.com', 'https://fonts.gstatic.com']) {
    if (!document.querySelector(`link[rel="preconnect"][href="${origin}"]`)) {
      const pc = document.createElement('link');
      pc.rel = 'preconnect';
      pc.href = origin;
      if (origin.includes('gstatic')) pc.crossOrigin = '';
      document.head.appendChild(pc);
    }
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.dataset['labFont'] = href;
  document.head.appendChild(link);
}
