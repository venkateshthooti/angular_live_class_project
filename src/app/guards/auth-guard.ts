import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  debugger;
  console.log('Auth Guard Executed');
  const loginLocalStorageData = localStorage.getItem('loginUserData');
  if (loginLocalStorageData != null) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
