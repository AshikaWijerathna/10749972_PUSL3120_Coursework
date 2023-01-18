import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { UserService } from 'src/app/services/user.service';
import { User } from 'src/app/shared/model/usercu';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  cartFoodQuantity = 0;
  user!:User;

  constructor(cartService:CartService,private userService:UserService) {
    cartService.getCartObservableFood().subscribe((newCartFood) => {
      this.cartFoodQuantity = newCartFood.carttotalCount;
    })
    userService.userObserve.subscribe((newUser) => {
      this.user = newUser;
    })
   }

  ngOnInit(): void {
  }
  logoutfood(){
    this.userService.logoutfood();
  }

  get authentication(){
    return this.user.token;
  }

}
