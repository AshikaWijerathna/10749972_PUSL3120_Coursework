import { CartFoodItem } from "./cartitem";

export class CartFood{
  cartitems: CartFoodItem[] = [];
  carttotalPrice: number = 0;
  carttotalCount: number = 0;
}
