import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const adminGuard: CanActivateFn = () => {
  const router = inject(Router);
  const korisnik = localStorage.getItem('korisnik');
  const parsed = korisnik ? JSON.parse(korisnik) : null;

  if (!parsed || parsed.role !== 'admin') {
    router.navigate(['/']);
    return false;
  }

  return true;
};
