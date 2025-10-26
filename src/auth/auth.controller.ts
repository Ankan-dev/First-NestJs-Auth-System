import { Body, Controller, Get, Param, Post, Req, Res,UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { registerRequest, loginRequest } from './Dto.types'
import express from 'express'
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {

    authservice: AuthService
    constructor(authservice: AuthService) {
        this.authservice = authservice
    }

    @Post('register')
    async register(@Body() registerDataDto: registerRequest) {
        return await this.authservice.registerService(registerDataDto)
    }

    @Post('login')
    async login(@Body() loginDataDto: loginRequest, @Res({ passthrough: true }) res: express.Response) {

        const loginResult = await this.authservice.loginService(loginDataDto)

        res.cookie('accessToken', loginResult.access_token, {
            httpOnly: true,
            secure:true,
            sameSite: 'lax',
        })

        return {
            status: loginResult.status,
            success:loginResult.success,
            message:loginResult.message
        }
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    async getprofile(@Req() req:express.Request){

        const id = req['user'].userId;

        const userData= await this.authservice.getProfile(id)
        return {
            status:userData.status,
            success:userData.success,
            message:userData.message,
            data:userData.data
        }
    }

    @UseGuards(AuthGuard)
    @Get('logout')
    async logoutUser(@Res({ passthrough: true }) res: express.Response){
        res.clearCookie('accessToken');
        return {
            status:200,
            success:true,
            message:"User logged out successfully"
        }
    }
}
