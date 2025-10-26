import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './schemas/user.schema';
import { Model } from 'mongoose';
import {serviceResponse,registerResponseData,loginResponseData} from './response.types'


@Injectable()
export class UserService {

    constructor(@InjectModel(User.name) private userModel: Model<User>) { }
    async registerUser(p0: { password: string; firstName: string; lastName: string; email: string; }):Promise<serviceResponse<registerResponseData>> {
       
        try {
            const checkUser = await this.userModel.findOne({ email: p0.email });
            if (checkUser) {
                return new serviceResponse(409,false,{firstName:'',lastName:'',email:''},"User Already exists")
            }
            const registerUser = await this.userModel.create({
                firstName: p0.firstName,
                lastName: p0.lastName,
                email: p0.email,
                password: p0.password
            })

            if (!registerUser) {
                return new serviceResponse(500,false,{firstName:'',lastName:'',email:''},"Could not create user due to internal server error")
            }



            const finalResponse = {
                firstName:registerUser.firstName,
                lastName:registerUser.lastName,
                email:registerUser.email
            }

            return new serviceResponse(201,true,finalResponse,"User Created successfully")
        } catch (error) {
            return new serviceResponse(500,false,{firstName:'',lastName:'',email:''},`Could not create user due to internal server error : ${error}`)
        }

    }

    async getLoginDetails(p0:{email:string}):Promise<serviceResponse<loginResponseData>>{
        try {
            const User = await this.userModel.findOne({email:p0.email}).select("password _id");

            if(!User){
                return new serviceResponse(404,false,{userId:'',password:''},"User not found")
            }

            return new serviceResponse(200,true,{userId:User._id.toString(),password:User.password},"User found successfully")
        } catch (error) {
            return new serviceResponse(500,false,{userId:'',password:''},`Couldnot get user due to internal server error: ${error}`)
        }
    }

    async getUserDetails(id:string):Promise<serviceResponse<registerResponseData>>{

        try {
            const UserDetails = await this.userModel.findById(id).select("-_id -password");
            if(!UserDetails){
                return new serviceResponse(404,false,{firstName:'',lastName:'',email:''},"User not found");
            }

            return new serviceResponse(200,false,UserDetails as registerResponseData,"User found successfully")
        } catch (error) {
            return new serviceResponse(404,false,{firstName:'',lastName:'',email:''},`User not found:${error}`);
        }
        

    }
}
