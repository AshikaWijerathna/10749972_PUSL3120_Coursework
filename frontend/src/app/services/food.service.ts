import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { sample_food_items, sample_tags } from 'src/data';
import { FOODSID_URL, FOODSKEY_URL, FOODSTAGNAME_URL, FOODSTAGS_URL, FOODS_URL } from '../shared/constants/urls';
import { Food } from '../shared/model/food';
import { Tag } from '../shared/model/tag';


@Injectable({
  providedIn: 'root'
})
export class FoodService {

  constructor(private http:HttpClient) { }

  getAll(): Observable<Food[]>{
    return this.http.get<Food[]>(FOODS_URL);
  }

  getAllFoodBySearchWord(searchWord: string){
    return this.http.get<Food[]>(FOODSKEY_URL + searchWord);
  }
  getAllTags(): Observable<Tag[]>{
    return this.http.get<Tag[]>(FOODSTAGS_URL);
  }
  getAllFoodsByTag(tag: string): Observable<Food[]>{
    return tag == "All"?
    this.getAll():
    this.http.get<Food[]>(FOODSTAGNAME_URL + tag);
  }

  getFoodItemById(foodItemId: string): Observable<Food>{
    return this.http.get<Food>(FOODSID_URL + foodItemId);
  }

}
