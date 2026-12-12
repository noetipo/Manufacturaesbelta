import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificacionService } from '../services/notificacion.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificacion = inject(NotificacionService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      notificacion.error(mensajeDeError(error));
      return throwError(() => error);
    })
  );
};

function mensajeDeError(error: HttpErrorResponse): string {
  const detalle = typeof error.error === 'object' && error.error?.message ? `: ${error.error.message}` : '';
  switch (error.status) {
    case 0:
      return 'No se pudo conectar con el servidor (gateway en puerto 8080)';
    case 400:
      return `Solicitud inválida${detalle}`;
    case 404:
      return 'Recurso no encontrado';
    case 409:
      return `Conflicto${detalle}`;
    case 503:
      return 'Servicio no disponible, intente más tarde';
    default:
      return error.status >= 500
        ? `Error interno del servidor${detalle}`
        : `Error ${error.status}${detalle}`;
  }
}
