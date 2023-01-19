"use strict";
exports.__esModule = true;
exports.OrderModel = exports.OrderFoodItem = exports.LatLngOrderSchema = void 0;
var mongoose_1 = require("mongoose");
var order_1 = require("../constant/order");
var foodmodel_1 = require("./foodmodel");
exports.LatLngOrderSchema = new mongoose_1.Schema({
    lat: { type: String, required: true },
    lng: { type: String, required: true }
});
exports.OrderFoodItem = new mongoose_1.Schema({
    food: { type: foodmodel_1.FoodItemSchema, required: true },
    cartprice: { type: Number, required: true },
    cartquantity: { type: Number, required: true }
});
var orderSchema = new mongoose_1.Schema({
    username: { type: String, required: true },
    useraddress: { type: String, required: true },
    useraddressLatLng: { type: exports.LatLngOrderSchema },
    paymentNo: { type: String },
    carttotalPrice: { type: Number, required: true },
    items: { type: [exports.OrderFoodItem], required: true },
    orderstatus: { type: String, "default": order_1.OrderStatusEnum.New },
    user: { type: mongoose_1.Schema.Types.ObjectId, required: true }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});
exports.OrderModel = (0, mongoose_1.model)('orderFood', orderSchema);
