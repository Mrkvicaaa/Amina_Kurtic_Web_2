import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);
  const korisnik = localStorage.getItem('korisnik');

  if (!korisnik) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
