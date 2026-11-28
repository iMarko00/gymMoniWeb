import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { startStyleLab } from './style-lab.entry';

// /style-lab exists in development builds only (see src/style-lab.entry.ts).
if (!startStyleLab()) {
  bootstrapApplication(AppComponent, appConfig)
    .catch((err) => console.error(err));
}
