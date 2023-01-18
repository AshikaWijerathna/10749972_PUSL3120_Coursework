import {Schema, model} from 'mongoose';
import bcrypt from 'bcryptjs';

export interface User{
  id:string;
  username:string;
  email:string;
  password:string;
  useraddress:string;
  userisAdmin: boolean;
}

export const UserSchema = new Schema<User>(
    {
        username:{type: String, required:true},
        email:{type: String, required:true, unique: true},
        password:{type: String, required:true},
        useraddress:{type: String, required:true},
        userisAdmin: {type: Boolean, required:true}
    },

    {
        timestamps:true,
        toJSON:{
            virtuals:true
        },
        toObject:{
            virtuals: true
        }
    }   
);

export const UserModel = model<User>('FoodUsersTable', UserSchema);