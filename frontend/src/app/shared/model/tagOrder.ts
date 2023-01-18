import { LatLng } from "leaflet";
import { CartFoodItem } from "./cartitem";

export class Order{
    id!:number;
    items!: CartFoodItem[];
    carttotalPrice!:number;
    username!:string;
    useraddress!:string;
    useraddressLatLng?:LatLng;
    paymentNo!:string;
    createdAT!:string;
    orderstatus!:string;

}
