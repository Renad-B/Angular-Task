import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, delay, map, tap, catchError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { AuthState, UserCredential } from '../models/auth.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private state$ = new BehaviorSubject<AuthState>({
    isLoggedIn: !!localStorage.getItem('app_token'),
    token: localStorage.getItem('app_token'),
    refreshToken: localStorage.getItem('app_refresh')
  });

  constructor(private http: HttpClient) {}

  state(): Observable<AuthState> {
    return this.state$.asObservable();
  }

  token(): string | null {
    return this.state$.value.token;
  }

  login(creds: UserCredential): Observable<boolean> {
    return this.http.get<UserCredential[]>('/assets/users.json').pipe(
      map(users => users.some(u => u.username === creds.username && u.password === creds.password)),
      tap(ok => {
        if (ok) {
          const token = 'mock-app-token';
          const refresh = 'mock-refresh-token';
          localStorage.setItem('app_token', token);
          localStorage.setItem('app_refresh', refresh);
          this.state$.next({ isLoggedIn: true, token, refreshToken: refresh });
        }
      }),
      catchError(err => {
        console.error('Login failed', err);
        return of(false);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('app_token');
    localStorage.removeItem('app_refresh');
    this.state$.next({ isLoggedIn: false, token: null, refreshToken: null });
  }

  refreshToken(): Observable<{ token: string }> {
    return of({ token: 'mock-app-token-refreshed' }).pipe(
      delay(500),
      tap(({ token }) => {
        localStorage.setItem('app_token', token);
        this.state$.next({ ...this.state$.value, token });
      })
    );
  }
}
