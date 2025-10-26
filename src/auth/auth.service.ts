import { Injectable } from '@nestjs/common';
import { loginRequest, registerRequest } from './Dto.types';
import bcrypt from 'bcryptjs'
import {UserService} from '../user/user.service'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

   private userService:UserService
    private jwtService:JwtService

    constructor (userService:UserService, jwtService: JwtService){
        this.userService=userService,
        this.jwtService=jwtService
    }

    async registerService(registerDataDto:registerRequest){
        const hashPassword = await bcrypt.hash(registerDataDto.password,10);

        const registerUserResponse = await this.userService.registerUser({...registerDataDto,password:hashPassword})
        return registerUserResponse
    }

    async loginService(loginDataDto:loginRequest){
        const getUserDetails = await this.userService.getLoginDetails({email:loginDataDto.email});

        const verifyPassword = await bcrypt.compare(loginDataDto.password,getUserDetails.data.password);

        if(!verifyPassword){
            return {
                access_token:"",
                success:false,
                message:"Incorrect Password",
                status:401
            }
        }

        const payload = {userId:getUserDetails.data.userId};

        const generateAccessToken = await this.jwtService.signAsync(payload);

        return {
            access_token:generateAccessToken,
            success:true,
            message:"User Loggedin successfully",
            status:200
        }        
    }

    async getProfile (id:string){
       const userDetails= await this.userService.getUserDetails(id);
       return userDetails
    }
}
