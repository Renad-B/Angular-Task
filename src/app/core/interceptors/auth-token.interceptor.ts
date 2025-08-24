import { Injectable } from '@angular/core';
import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { AuthService } from '../auth/auth.service';
import { environment } from '../../../environments/environment.development';

@Injectable()
export class AuthTokenInterceptor implements HttpInterceptor {
  constructor(private auth: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = req;

    if (req.url.startsWith(environment.apiUrl)) {
      authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${environment.apiKey}` }
      });
    }

    return next.handle(authReq).pipe(
      catchError((err: HttpErrorResponse) => {
        if (err.status === 401) {
          return this.auth.refreshToken().pipe(
            switchMap(({ token }) => {
              const retriedReq = req.clone({
                setHeaders: { Authorization: `Bearer ${token}` }
              });
              return next.handle(retriedReq);
            }),
            catchError(e => {
              this.auth.logout();
              return throwError(() => e);
            })
          );
        }
        return throwError(() => err);
      })
    );
  }
}
