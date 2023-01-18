import {Router} from 'express';
import asyncHandler from 'express-async-handler';
import { OrderStatusEnum } from '../constant/order';
import authMiddle from '../middleware/auth.middle';
import { OrderModel } from '../model/ordermodel';

const router = Router();
router.use(authMiddle);

router.post('/create', asyncHandler(async(req:any, res:any)=>{
    const order = req.body;

    if(order.items.length <= 0){
        res.status(400).send('Cart is Empty');
        return;
    } 
    await OrderModel.deleteOne({
        user: req.user.id,
        orderstatus: OrderStatusEnum.New
    });
    const newOrder =  new OrderModel({...order,user:req.user.id});
    await newOrder.save();
    res.send(newOrder);
}))

router.get('/neworder', asyncHandler(async(req:any,res)=>{
    const order = await getcurrentuserOrder(req);
    if(order) res.send(order);
    else res.status(400).send({ error: 'Order not found' });
}))

router.post('/pay', asyncHandler(async (req:any,res)=> {
    const {paymentNo} = req.body;
    const order = await getcurrentuserOrder(req);
    if(!order){
        res.status(400).send('Order not found');
        return;
    }
    order.paymentNo = paymentNo;
    order.orderstatus = OrderStatusEnum.Paid;
    await order.save();

    res.send(order._id);
}))

router.get('/track/:id', asyncHandler(async (req, res)=> {
    const order = await OrderModel.findById(req.params.id);
    res.send(order);

}))
export default router;

async function getcurrentuserOrder(req: any) {
    return await OrderModel.findOne({ user: req.user.id, orderstatus: OrderStatusEnum.New });
}
