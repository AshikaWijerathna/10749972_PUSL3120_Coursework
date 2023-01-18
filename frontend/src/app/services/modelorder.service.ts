import {HttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CREATENEW_ORDER, NEW_ORDER_URL, ORDER_URL, PAY_URL } from '../shared/constants/urls';
import { Order } from '../shared/model/tagOrder';

@Injectable({
  providedIn: 'root'
})
export class ModelorderService {


  constructor(private http:HttpClient) { }
  create(order:Order){
    return this.http.post<Order>(CREATENEW_ORDER, order);
  }
  getcurrentuserOrder():Observable<Order>{
    return this.http.get<Order>(NEW_ORDER_URL);
  }
  pay(order:Order):Observable<string>{
    return this.http.post<string>(PAY_URL,order);
  }
  trackorderById(id:number):Observable<Order>{
    return this.http.get<Order>(ORDER_URL + id);
  }
}
