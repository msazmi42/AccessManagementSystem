import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../services/user.service';
import { map, catchError, of } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const toastr = inject(ToastrService);
  const service = inject(UserService);

  const menuname = state.url.split('/').filter(x => x)[0] || '';
  console.log("Checking permission for:", menuname);

  const username = localStorage.getItem('username');
  const userrole = localStorage.getItem('userrole') as string;

  if (!username) {
    toastr.warning('UnAuthorized access');
    return router.createUrlTree(['/login']);
  }

  if (!menuname) {
    return true; // no menuname means no permission check needed
  }

  return service.GetMenuPermission(userrole, menuname).pipe(
    map(item => {
      if (item.haveview) {
        return true;
      } else {
        toastr.warning('UnAuthorized access');
        return router.createUrlTree(['/']);
      }
    }),
    catchError(() => {
      toastr.error('Error checking permission');
      return of(router.createUrlTree(['/']));
    })
  );
};
