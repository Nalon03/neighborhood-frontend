import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError(err => {
      const message: string = err.error?.message ?? err.message ?? 'An unexpected error occurred';
      return throwError(() => new Error(message));
    }),
  );
