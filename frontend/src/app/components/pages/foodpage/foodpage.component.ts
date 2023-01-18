import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/services/cart.service';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/model/food';

@Component({
  selector: 'app-foodpage',
  templateUrl: './foodpage.component.html',
  styleUrls: ['./foodpage.component.css']
})
export class FoodpageComponent implements OnInit {
  food!: Food;

  constructor(activatedRoute:ActivatedRoute, foodService:FoodService, private cartService:CartService, private router:Router) {
    activatedRoute.params.subscribe((params)=>{
      if(params['foodid'])
      foodService.getFoodItemById(params['foodid']).subscribe(backendFood => {
        this.food = backendFood;
      });

    })
  }
  ngOnInit(): void {
  }
  addToCart(){
    this.cartService.addToCartfood(this.food);
    this.router.navigateByUrl('/cart-page');

  }
}
