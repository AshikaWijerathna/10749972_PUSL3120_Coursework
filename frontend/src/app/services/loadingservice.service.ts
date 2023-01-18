import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingserviceService {
  private isLoadingSub = new BehaviorSubject<boolean>(false);

  constructor() { }

  shloading(){
    this.isLoadingSub.next(true);
  }

  hloading(){
    this.isLoadingSub.next(false);
  }

  get isloading(){
    return this.isLoadingSub.asObservable();
  }
}
