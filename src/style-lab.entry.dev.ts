/**
 * Development replacement for src/style-lab.entry.ts (see angular.json fileReplacements).
 * Lives next to the stub so imports resolve the same for TypeScript and the bundler.
 */
export function startStyleLab(): boolean {
  if (!location.pathname.startsWith('/style-lab')) return false;
  import('./app/style-lab/lab').then(m => m.bootstrapLab());
  return true;
}
