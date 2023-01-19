import dotenv from 'dotenv';
dotenv.config();

import bodyParser from 'body-parser';
import express from "express";
import cors from "cors";
import foodRouter from './routes/foodRoutes.router';
import userRouter from './routes/userR.router';
import orderRouter from './routes/orderRoutes.router';
import {databaseConnection} from './config/mongo.config';


databaseConnection();

const app = express();
app.use(cors());
app.options('*',cors());
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.json());

app.use(cors({
    credentials:true,
    origin: ["http://localhost:4200"]
}));
app.use('/api/v1/foods', foodRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/order', orderRouter);

app.use(express.static('public'));
app.get('*', (req,res) => {
    res.sendFile(__dirname + '/public/index.html');
})

const port = process.env.PORT || 3000;
app.listen(port, ()=> {
    console.log("Web server on port http://localhost:"+ port);
})
