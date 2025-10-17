import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { catchError, map, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  //private apiUrl = 'http://localhost:8089/api/v1/auth';

  constructor(private http: HttpClient, private router: Router) {}

  authenticate(email: string, password: string): Observable<any> {
    return this.http.post<any>(`http://localhost:8089/api/v1/auth/authenticate`, { email, password }).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('refreshToken', response.refreshToken);
      }),
      catchError(error => {
        console.error('Authentication error', error);
        return throwError(error);
      })
    );
  }

  getProfile(): Observable<any> {
    return this.http.get(`http://localhost:8089/api/v1/auth/profile`).pipe(
      catchError(error => {
        console.error('Profile error', error);
        return throwError(error);
      })
    );
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  refreshToken(token: string): Observable<boolean> {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
        return this.http.post<any>(`http://localhost:8089/api/v1/auth/refresh`, { refreshToken }).pipe(
            map(response => {
                localStorage.setItem('token', response.accessToken);
                localStorage.setItem('refreshToken', response.refreshToken);
                return true;
            }),
            catchError(error => {
                console.error('Error refreshing token', error);
                this.router.navigate(['/login']);
                return of(false);
            })
        );
    } else {
        this.router.navigate(['/login']);
        return of(false);
    }
}

  logout(): Observable<any> {
    const token = localStorage.getItem('token');
    return this.http.post('http://localhost:8089/api/v1/auth/logout', { token }, { responseType: 'text', withCredentials: true }).pipe(
      tap(response => {
        console.log(response); // This will log "Logged out successfully"
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        this.router.navigate(['/login']);
      }),
      catchError(error => {
        console.error('Error logging out', error);
        return throwError(error);
      })
    );
  }
  private apiUrl = `http://localhost:8089/api/v1/reset-password-request`;
  private resetPasswordUrl = `http://localhost:8089/api/v1/reset-password`;
  requestPasswordReset(email: string): Observable<any> {
    return this.http.post(this.apiUrl, null, { params: { email } });
  }

  resetPassword(token: string, newPassword: string): Observable<any> {
    return this.http.post(this.resetPasswordUrl, null, { params: { token, newPassword } });
  }
}
