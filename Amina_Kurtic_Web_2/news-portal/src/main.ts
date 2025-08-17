import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { Layout } from './app/components/layout/layout';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(Layout, {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
});
