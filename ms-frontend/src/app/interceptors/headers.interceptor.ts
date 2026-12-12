import { HttpInterceptorFn } from '@angular/common/http';

export const headersInterceptor: HttpInterceptorFn = (req, next) => {
  const conHeaders = req.clone({
    setHeaders: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    }
  });
  return next(conHeaders);
};
