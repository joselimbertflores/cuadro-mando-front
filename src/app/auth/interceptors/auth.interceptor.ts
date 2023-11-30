import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpHeaders,
  HttpErrorResponse,
} from '@angular/common/http';
import { Observable, catchError, finalize, throwError } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private router: Router) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    const headers = new HttpHeaders().set(
      'Authorization',
      `Bearer ${localStorage.getItem('token') || ''}`
    );
    const reqClone = request.clone({
      headers,
    });
    return next.handle(reqClone).pipe(
      catchError((Error: HttpErrorResponse) => {
        this.handleErrors(Error);
        return throwError(() => Error);
      })
    );
  }
  handleErrors(error: HttpErrorResponse) {
    if (error.status === 401) {
      this.router.navigate(['/login']);
    } else if (error.status === 403) {
      Swal.fire('Sin autorizacion', error.error.message, 'warning');
    } else if (error.status === 404) {
      Swal.fire({
        title: 'El recurso solicitado no existe',
        text: error.error.message,
        icon: 'info',
        confirmButtonText: 'Aceptar',
      });
    } else if (error.status >= 500) {
      Swal.fire({
        icon: 'error',
        title: 'Error en el servidor',
        text: 'La operacion no se pudo completar',
        confirmButtonText: 'Aceptar',
      });
    } else if (
      error.status < 500 &&
      error.status >= 400 &&
      error.status !== 401 &&
      error.status !== 404
    ) {
      const message =
        typeof error.error.message === 'string'
          ? error.error.message
          : 'El formato de celdas proporcionado no es válido.';
      Swal.fire({
        title: 'Solicitud incorrecta',
        text: message,
        icon: 'warning',
        confirmButtonText: 'Aceptar',
      });
    }
    return throwError(() => error);
  }
}
