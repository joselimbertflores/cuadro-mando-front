import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  console.log( route.data['resource']);
  console.log(authService.roles);
  const accesRoles: string[] = route.data['resource'];
  return authService.roles.some((role) => accesRoles.includes(role));
};
