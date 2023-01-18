import {model, Schema,Types} from 'mongoose';
import { OrderStatusEnum } from '../constant/order';
import { Food, FoodItemSchema } from './foodmodel';


export interface LatLng{
    lat:string;
    lng:string;
}

export const LatLngOrderSchema = new Schema<LatLng>({
    lat:{type:String, required:true},
    lng:{type:String, required:true},
});

export interface OrderFoodItem{
    food: Food;
    cartprice:number;
    cartquantity:number;
}
export const OrderFoodItem = new Schema<OrderFoodItem>({
    food:{type:FoodItemSchema, required:true},
    cartprice:{type:Number, required:true},
    cartquantity:{type:Number, required:true}
});

export interface Order{
    id:number;
    items:OrderFoodItem[];
    carttotalPrice:number;
    username:string;
    useraddress:string;
    useraddressLatLng:LatLng;
    paymentNo:string;
    orderstatus:OrderStatusEnum;
    user:Types.ObjectId;
    createdAT:Date;
    updatedAt:Date;
}

const orderSchema = new Schema<Order>({
    username: {type: String,required:true},
    useraddress:{type: String, required:true},
    useraddressLatLng:{type: LatLngOrderSchema},
    paymentNo:{type: String},
    carttotalPrice:{type: Number, required:true},
    items:{type:[OrderFoodItem],required:true},
    orderstatus:{type: String, default:OrderStatusEnum.New},
    user:{type: Schema.Types.ObjectId,required:true}
},
{
    timestamps:true,
    toJSON:{
        virtuals:true
    },
    toObject:{
        virtuals:true
    }
},
)

export const OrderModel = model('orderFood', orderSchema);