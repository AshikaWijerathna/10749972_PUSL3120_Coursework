import { model, Schema } from "mongoose";

export interface Food{
    id: string,
    foodname: string;
    foodprice: number;
    tags?: string[];
    favourite: boolean;
    foodImageUrl: string;
    foodorigins: string[];
    cookingduration:string;

}

export const FoodItemSchema = new Schema<Food>(
    {
        foodname: {type: String, required:true},
        foodprice: {type: Number, required:true},
        tags: {type: [String]},
        favourite: {type: Boolean, default:false},
        foodImageUrl: {type: String, required:true},
        foodorigins: {type: [String], required:true},
        cookingduration: {type: String, required:true},
    } ,
    {
        timestamps:true,
        toJSON:{
            virtuals: true
        },
        toObject:{
            virtuals: true
        },

    })
export const FoodItemModel = model<Food>('foodTable', FoodItemSchema);
