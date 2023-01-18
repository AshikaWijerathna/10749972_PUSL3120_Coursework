import { HttpClient } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { USERLOG_URL, USER_REGISTER_URL } from '../shared/constants/urls';
import { ILUser } from '../shared/interface/ILUser';
import { User } from '../shared/model/usercu';
import { ILuserRegister } from '../shared/interface/ILuserRegister';

const USER_KEY_PR = 'User';
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userserverSubject = new BehaviorSubject<User>(this.getUserLocal());
  public userObserve:Observable<User>;

  constructor(private http:HttpClient, private toastrService:ToastrService) {
    this.userObserve = this.userserverSubject.asObservable();
  }

  public get currentUser():User{
    return this.userserverSubject.value;
  }

  userLogin(loginUser:ILUser):Observable<User>{
    return this.http.post<User>(USERLOG_URL,loginUser).pipe(
      tap({
        next: (user)=> {
          this.setUserLocal(user);
          this.userserverSubject.next(user);
          this.toastrService.success(
            `Welcome to the AW Food ${user.username}`,
            'User was Login'
          );
        },
        error: (errorsend) => {
          this.toastrService.error(errorsend.error, 'Cannot Login');
        }
      })
      );
  }
  userRegister(userRegister:ILuserRegister): Observable<User>{
    return this.http.post<User>(USER_REGISTER_URL,userRegister).pipe(
      tap({
        next: (user)=> {
          this.setUserLocal(user);
          this.userserverSubject.next(user);
          this.toastrService.success(
            `Welcome to the AW Food ${user.username}`,
            'User was Register'
          );
        },
        error: (errorsend) => {
          this.toastrService.error(errorsend.error, 'User Cannot register');
        }
      })
      );
  }
  logoutfood(){
    this.userserverSubject.next(new User());
    localStorage.removeItem(USER_KEY_PR);
    window.location.reload();
  }
  private setUserLocal(user:User){
    localStorage.setItem(USER_KEY_PR, JSON.stringify(user));
  }
  private getUserLocal():User{
    const userJS = localStorage.getItem(USER_KEY_PR);
    if(userJS){
      return JSON.parse(userJS) as User;
    }
    return new User();
  }
}



