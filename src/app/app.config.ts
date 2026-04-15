import {
  ApplicationConfig,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { delayInterceptor } from './core/interceptors/delay.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    // Zoneless change detection — the Angular 21 signals-first approach.
    // No zone.js needed; signals drive all updates reactively.
    provideZonelessChangeDetection(),
    provideRouter(routes, withViewTransitions()),
    provideHttpClient(withInterceptors([delayInterceptor])),
  ],
};
