import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';
import { CartFood } from 'src/app/shared/model/cart';
import { CartFoodItem } from 'src/app/shared/model/cartitem';

@Component({
  selector: 'app-cart-page',
  templateUrl: './cart-page.component.html',
  styleUrls: ['./cart-page.component.css']
})
export class CartPageComponent implements OnInit {
  cart!: CartFood;

  constructor(private cartService:CartService) {
    this.cartService.getCartObservableFood().subscribe((cartproduct)=> {
      this.cart = cartproduct;
    })
  }

  ngOnInit(): void {
  }
  removeFromCart(cartItem:CartFoodItem){
    this.cartService.removeFromCartFood(cartItem.food.id);
  }
  changeQuantity(cartItem:CartFoodItem, quantityInString:string){
    const quantity = parseInt(quantityInString);
    this.cartService.changeFoodQuantity(cartItem.food.id, quantity);
  }

}
