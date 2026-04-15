import { Routes } from '@angular/router';

export const CONFIRMATION_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./confirmation.component').then(m => m.ConfirmationComponent),
  },
];
