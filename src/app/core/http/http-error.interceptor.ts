import { inject } from '@angular/core';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from '../notifications/notification.service';
import { catchError, throwError } from 'rxjs';

function humanizeHttpError(err: HttpErrorResponse): string {
  const code = err.status || 0;
  if (code === 0)   return 'No hay conexión con el servidor.';
  if (code === 401) return 'Sesión no válida. Vuelve a iniciar sesión.';
  if (code === 403) return 'No tienes permisos para esta acción.';
  if (code === 404) return 'Recurso no encontrado.';
  if (code >= 500)  return 'Error del servidor. Intenta más tarde.';
  return err.error?.message || err.message || `Error HTTP (${code}).`;
}

export const httpErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const notify = inject(NotificationService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const msg = humanizeHttpError(err);
      notify.error(msg);
      if (err.status === 401) router.navigateByUrl('/auth/login');
      return throwError(() => err);
    })
  );
};
