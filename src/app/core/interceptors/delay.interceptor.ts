import { HttpInterceptorFn } from '@angular/common/http';
import { delay } from 'rxjs/operators';

/** interceptor adds a random 500ms–4500ms delay to everynoutgoing request. tree-shakable. */
export const delayInterceptor: HttpInterceptorFn = (outgoingRequest, nextHandler) => {
  const randomDelayMilliseconds = Math.floor(Math.random() * 4000) + 500;
  return nextHandler(outgoingRequest).pipe(delay(randomDelayMilliseconds));
};
