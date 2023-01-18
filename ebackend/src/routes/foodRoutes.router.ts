import {Router} from 'express';
import { sample_food_items, sample_tags } from '../data';
import asyncHandler from 'express-async-handler';
import { FoodItemModel } from '../model/foodmodel';
import mongoose from "mongoose";

const router = Router();
//food count
router.get('/seed', asyncHandler( async(req,res) => {
    const foodc = await FoodItemModel.countDocuments();
    if(foodc>0){
        res.send("Already done");
        return;
    }
    await FoodItemModel.create(sample_food_items);
    res.send("Loaded Food Items");
}))
//foodlist
router.get('/', asyncHandler(async(req,res) => {
    const foods = await FoodItemModel.find();
    res.send(foods);
}))
//serach by name
router.get('/search/:searchWord', asyncHandler(async(req,res)=> {
    const regsearch = new RegExp(req.params.searchWord, 'i');
    const foods = await FoodItemModel.find({foodname: {$regex:regsearch}})
    res.send(foods);
}))
//tags list
router.get('/tags', asyncHandler(async(req,res)=> {
    const tags = await FoodItemModel.aggregate([
        {$unwind: '$tags'},{$group:{_id: '$tags', count: {$sum: 1}}},{$project:{_id: 0,name:'$_id', count:'$count'}}]).sort({count: -1});
    const all = {
        name: 'All',
        count: await FoodItemModel.countDocuments()
    }
    tags.unshift(all);
    res.send(tags);
}))
//tagname
router.get('/tag/:tagName', asyncHandler(async(req,res)=> {
    const foods = await FoodItemModel.find({tags: req.params.tagName})
    res.send(foods);
}))
//food by id
router.get('/:foodid', asyncHandler(async(req,res)=> {
    const food = await FoodItemModel.findById(req.params.foodid);
    if(!food){
        res.status(500).json({message: 'Cannot get the food'});
    }
    res.send(food);
}))

export default router;