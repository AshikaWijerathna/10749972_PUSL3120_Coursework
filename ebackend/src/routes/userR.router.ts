import {Router} from 'express';
import {sample_users } from '../data';
import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import { User, UserModel } from '../model/usermodel';
import bcrypt from 'bcrypt';
const router = Router();

router.get('/seed', asyncHandler( async(req,res) => {
    const userco = await UserModel.countDocuments();
    if(userco>0){
        res.send("Already done");
        return;
    }
    await UserModel.create(sample_users);
    res.send("Loaded User Data");
}))

router.post('/loginpage', asyncHandler(async(req ,res)=> {
    const {email, password} = req.body;
    const user = await UserModel.findOne({email});

    if(user && (await bcrypt.compare(password, user.password))){
        res.send(tokenResponse(user));
    }else{
        res.status(400).send("User cannot log")
    }
}))
router.post('/registerpage', asyncHandler(async(req,res)=> {
    const {username, email,password, useraddress} = req.body;
    const user = await UserModel.findOne({email});

    if(user){
        res.status(400).send("You have already an account");
        return;
    }
        const encryptedPassword = await bcrypt.hash(password, 10);
        const newUser:User = {
            id: '',
            username,
            email:email.toLowerCase(),
            password: encryptedPassword,
            useraddress,
            userisAdmin: false

        }
        const daauser = await UserModel.create(newUser);
        res.send(tokenResponse(daauser));
}))
const tokenResponse = (user : User) =>{
    const token = jwt.sign({
       id: user.id, email:user.email, userisAdmin:user.userisAdmin
    },process.env.JWTTOKEN ,{
        expiresIn: "50d"
    });

    return {
        id: user.id,
        email: user.email,
        username: user.username,
        useraddress: user.useraddress,
        userisAdmin: user.userisAdmin,
        token: token
    };
}
export default router;