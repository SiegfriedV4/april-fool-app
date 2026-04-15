import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PrankService } from '../services/prank.service';

/** Functional route guard — 40% of the time it bounces the user back to /brew*/
export const patienceGuard: CanActivateFn = (_activatedRoute, _routerState) => { 
  const router = inject(Router);
  const prankService = inject(PrankService);

  const randomRollSucceeded = Math.random() > 0.4;

  if (randomRollSucceeded) {
    return true;
  }

  const errorMessage = prankService.getNextPassiveAggressiveMessage();
  router.navigate(['/brew'], { queryParams: { error: errorMessage } });
  return false;
};
