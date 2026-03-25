import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { SessionService } from '../services/session-service';
import { catchError, retryWhen, switchMap, tap } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  constructor(
    private sessionService: SessionService,
    private snackbar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    request = this.AuthRequest(request);
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        console.log(error);
        if (error.status == 401) {
          if (this.sessionService.isLoggedIn()) {
            return this.sessionService.RefreshToken().pipe(
              switchMap(() => {
                request = this.AuthRequest(request);
                return next.handle(request);
              })
            );
          } else {
            this.HandleUnauth();
          }
        }
        this.snackbar.open(
          `${error.status} ${error.statusText} ${error.message}`,
          'Close',
          {
            duration: 60000,
          }
        );

        return throwError(error);
      })
    );
  }

  private AuthRequest(request: HttpRequest<any>): HttpRequest<any> {
    if (this.sessionService.isLoggedIn()) {
      if (request.url.indexOf('create-listing') > -1) {
      } else {
        request = request.clone({
          setHeaders: {
            Authorization: `Bearer ${this.sessionService.getToken()}`,
          },
        });
      }
    }
    return request;
  }

  private HandleUnauth(): void {
    this.snackbar
      .open(
        'You need to be logged in to complete this action. Please login and try again',
        'Close',
        {
          duration: 3000,
        }
      )
      .afterDismissed()
      .subscribe(() => {
        this.sessionService.setSuccessRoute(this.router.url);
        this.router.navigate(['/login']);
      });
  }
}
