import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { FoodService } from 'src/app/services/food.service';
import { Food } from 'src/app/shared/model/food';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  foods: Food[] = [];

  constructor(private foodService:FoodService, activatedRoute:ActivatedRoute) {
    let foodsObservableA:Observable<Food[]>;
    activatedRoute.params.subscribe((params)=> {
      if(params['searchWord'])
      foodsObservableA = this.foodService.getAllFoodBySearchWord(params['searchWord']);
      else if(params['tag'])
      foodsObservableA =this.foodService.getAllFoodsByTag(params['tag']);
      else
      foodsObservableA = foodService.getAll();

      foodsObservableA.subscribe((backendFood) => {
        this.foods = backendFood;
      })
    })
  }

  ngOnInit(): void {
  }

}
