import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpEventType
} from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoadingserviceService } from 'src/app/services/loadingservice.service';

var pendingR = 0;

@Injectable()
export class LoadingserviceInterceptor implements HttpInterceptor {

  constructor(private loadingService:LoadingserviceService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.loadingService.shloading();
    pendingR = pendingR + 1;
    return next.handle(request).pipe(
      tap({
        next:(event)=>{
          if(event.type === HttpEventType.Response){
            this.handleHideLoading();
          }
        },
        error:(_)=> {
          this.handleHideLoading();

        }
      })
    );
  }
  handleHideLoading(){
    pendingR = pendingR -1;
    if(pendingR === 0){
      this.loadingService.hloading();
    }
  }
}
