import { Routes } from '@angular/router';
import { patienceGuard } from './core/guards/patience.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'brew',
    pathMatch: 'full',
  },
  {
    path: 'brew',
    loadChildren: () =>
      import('./features/beverage-builder/beverage-builder.routes')
        .then(m => m.BEVERAGE_BUILDER_ROUTES),
  },
  {
    path: 'review',
    canActivate: [patienceGuard],  
    loadChildren: () =>
      import('./features/order-review/order-review.routes')
        .then(m => m.ORDER_REVIEW_ROUTES),
  },
  {
    path: 'confirmed',
    loadChildren: () =>
      import('./features/confirmation/confirmation.routes')
        .then(m => m.CONFIRMATION_ROUTES),
  },
  { path: '**', redirectTo: 'brew' },
];
