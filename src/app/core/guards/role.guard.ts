import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';
import { AuthStore } from '../../domains/auth/store/auth.store';
import { UserRole } from '../../domains/auth/models/user.model';

/**
 * Route data: { role: 'worker' | 'customer' }
 * Redirects to '/' when the signed-in user's role does not match.
 */
export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authStore = inject(AuthStore);
  const router = inject(Router);
  const requiredRole = route.data['role'] as UserRole;

  if (authStore.user()?.role === requiredRole) {
    return true;
  }

  return router.createUrlTree(['/']);
};
