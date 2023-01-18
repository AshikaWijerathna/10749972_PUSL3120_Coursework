import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartFood } from '../shared/model/cart';
import { CartFoodItem } from '../shared/model/cartitem';
import { Food } from '../shared/model/food';

@Injectable({
  providedIn: 'root'
})
export class CartService {
private cartfood: CartFood = this.getCartFromLocalStoragefood();
private cartISubject: BehaviorSubject<CartFood> = new BehaviorSubject(this.cartfood);
  constructor() { }

  addToCartfood(food:Food):void{
    let cartproduct = this.cartfood.cartitems.find(foodproduct => foodproduct.food.id == food.id);
    if(cartproduct)
     return;

    this.cartfood.cartitems.push(new CartFoodItem(food));
    this.setCartLocalStorageCart();
  }

  removeFromCartFood(foodId: string):void {
    this.cartfood.cartitems = this.cartfood.cartitems.filter(foodproduct=> foodproduct.food.id != foodId);
    this.setCartLocalStorageCart();
  }
  changeFoodQuantity(foodId:string, quantity:number){
    let cartproduct = this.cartfood.cartitems.find(foodproduct => foodproduct.food.id == foodId);
    if(!cartproduct) return;

    cartproduct.cartquantity = quantity;
    cartproduct.cartprice = quantity * cartproduct.food.foodprice;
    this.setCartLocalStorageCart();
  }
  clearCartFood(){
    this.cartfood = new CartFood();
    this.setCartLocalStorageCart();
  }
  getCartObservableFood():Observable<CartFood>{
    return this.cartISubject.asObservable();
  }
  getCart():CartFood{
    return this.cartISubject.value;
  }

  private setCartLocalStorageCart(): void{
    this.cartfood.carttotalPrice = this.cartfood.cartitems.reduce((previoussum, currentItem) => previoussum + currentItem.cartprice, 0);
    this.cartfood.carttotalCount = this.cartfood.cartitems.reduce((previoussum, currentItem)=> previoussum + currentItem.cartquantity, 0)

    const cartJson = JSON.stringify(this.cartfood);
    localStorage.setItem('CartFood', cartJson);
    this.cartISubject.next(this.cartfood);
  }

  private getCartFromLocalStoragefood():CartFood{
    const cartFoodJson = localStorage.getItem('CartFood');
    return cartFoodJson? JSON.parse(cartFoodJson): new CartFood();
  }
}
