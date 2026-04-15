import { Routes } from '@angular/router';

export const BEVERAGE_BUILDER_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./beverage-builder.component').then(m => m.BeverageBuilderComponent),
  },
];
