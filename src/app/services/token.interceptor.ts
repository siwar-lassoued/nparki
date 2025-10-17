import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { catchError, switchMap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService, private router: Router) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    let authReq = request;
    const token = localStorage.getItem('token');

    if (token) {
      authReq = request.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }

    return next.handle(authReq).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401 && error.url?.endsWith('/refresh')) {
          // Handle failed token refresh
          this.router.navigate(['/login']);
          return throwError(() => new Error('Unauthorized'));
        }

        if (error.status === 401 && token) {
          // Attempt to refresh token
          return this.authService.refreshToken(token).pipe(
            switchMap((response: any) => {
              localStorage.setItem('token', response.token);
              authReq = request.clone({
                setHeaders: { Authorization: `Bearer ${response.token}` }
              });
              return next.handle(authReq);
            }),
            catchError((refreshError) => {
              this.router.navigate(['/login']);
              return throwError(() => new Error('Unauthorized'));
            })
          );
        }

        return throwError(() => error);
      })
    );
  }
}