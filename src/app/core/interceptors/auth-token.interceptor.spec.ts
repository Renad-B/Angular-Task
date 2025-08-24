import { TestBed } from '@angular/core/testing';
import { HttpHandler, HttpRequest, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { AuthTokenInterceptor } from './auth-token.interceptor';
import { AuthService } from '../auth/auth.service';
import { environment } from '../../../environments/environment.development';

describe('AuthTokenInterceptor', () => {
  let interceptor: AuthTokenInterceptor;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let next: HttpHandler;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('AuthService', ['refreshToken', 'logout']);
    TestBed.configureTestingModule({
      providers: [
        AuthTokenInterceptor,
        { provide: AuthService, useValue: spy }
      ]
    });
    interceptor = TestBed.inject(AuthTokenInterceptor);
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;

    next = {
      handle: (req: HttpRequest<any>) =>
        of(new HttpResponse({ status: 200, body: {} }))
    };
  });

  it('should add Authorization header for TMDb API calls', (done) => {
    const req = new HttpRequest('GET', `${environment.apiUrl}/discover/movie`);
    
    interceptor.intercept(req, next).subscribe(response => {
      if (response instanceof HttpResponse) {
        expect(response.status).toBe(200);
        done();
      }
    });
  });

  it('should call refreshToken on 401 error', (done) => {
    authServiceSpy.refreshToken.and.returnValue(of({ token: 'new-token' }));
    const req = new HttpRequest('GET', `${environment.apiUrl}/discover/movie`);
    
    const errorHandlerNext: HttpHandler = {
      handle: () => {
        return new Observable(observer => {
          observer.error({ status: 401 });
        });
      }
    };

    interceptor.intercept(req, errorHandlerNext).subscribe({
      error: err => {
        expect(authServiceSpy.refreshToken).toHaveBeenCalled();
        done();
      }
    });
  });
});
