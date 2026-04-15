import { Routes } from '@angular/router';

export const ORDER_REVIEW_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./order-review.component').then(m => m.OrderReviewComponent),
  },
];
