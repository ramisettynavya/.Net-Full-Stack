
import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);

  const user = localStorage.getItem('currentUser');

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  const loggedUser = JSON.parse(user);

  const requiredRole = route.data['role'];

  if (loggedUser.role === requiredRole) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};
