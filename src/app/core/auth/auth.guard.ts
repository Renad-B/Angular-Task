import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.auth.state().pipe(
      take(1),
      map(s => {
        if (s.isLoggedIn) {
          return true; 
        } else {
          // redirect to login if not logged in
          return this.router.createUrlTree(['/login']);
        }
      })
    );
  }
}
