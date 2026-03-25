import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { HTTPCONSTANTS } from './http-constants';
import { prod as plato_env } from '../../environments/environment-config';
import { prod as api_env } from '../../environments/environment-config';

@Injectable()
export class UrlInterceptor implements HttpInterceptor {
  constructor() {}
  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    if (request.url.indexOf(HTTPCONSTANTS.apiBaseAddress) > -1) {
      // PLATEX REQUEST
      request = request.clone({
        url: request.url
          .replace(HTTPCONSTANTS.protocol, api_env.apiProtocol)
          .replace(HTTPCONSTANTS.apiBaseAddress, api_env.apiBaseAddress)
          .replace(HTTPCONSTANTS.platoProtocol, api_env.platoProtocol)
          .replace(HTTPCONSTANTS.platoBaseAddress, api_env.platoBaseAddress),
      });
    } else {
      // PLATO REQUEST
      request = request.clone({
        url: request.url
          .replace(HTTPCONSTANTS.protocol, plato_env.apiProtocol)
          .replace(HTTPCONSTANTS.apiBaseAddress, plato_env.apiBaseAddress)
          .replace(HTTPCONSTANTS.platoProtocol, plato_env.platoProtocol)
          .replace(HTTPCONSTANTS.platoBaseAddress, plato_env.platoBaseAddress),
      });
    }
    return next.handle(request);
  }
}
