import {connect, ConnectOptions} from 'mongoose';

export const databaseConnection = () => {
    connect(process.env.MONGODB_URL!, {
        useNewUrlParser:true,
        useUnifiedTopology: true
    } as ConnectOptions).then(()=> console.log("Mongo DB connection is successful"),
    (error) => console.log('Mongo DB conection is unsuccessful'))
}