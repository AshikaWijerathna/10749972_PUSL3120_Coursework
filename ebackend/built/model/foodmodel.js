"use strict";
exports.__esModule = true;
exports.FoodItemModel = exports.FoodItemSchema = void 0;
var mongoose_1 = require("mongoose");
exports.FoodItemSchema = new mongoose_1.Schema({
    foodname: { type: String, required: true },
    foodprice: { type: Number, required: true },
    tags: { type: [String] },
    favourite: { type: Boolean, "default": false },
    foodImageUrl: { type: String, required: true },
    foodorigins: { type: [String], required: true },
    cookingduration: { type: String, required: true }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true
    },
    toObject: {
        virtuals: true
    }
});
exports.FoodItemModel = (0, mongoose_1.model)('foodTable', exports.FoodItemSchema);
