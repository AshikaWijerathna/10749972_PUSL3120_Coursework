import { Food } from "./food";

export class CartFoodItem{
  constructor(public food:Food){

  }
  cartquantity: number = 1;
  cartprice: number = this.food.foodprice;
}
