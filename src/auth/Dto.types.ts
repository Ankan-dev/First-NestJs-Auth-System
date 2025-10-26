import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
export class registerRequest{

    @IsString()
    @IsNotEmpty()
    firstName:string;

    @IsString()
    @IsNotEmpty()
    lastName:string;

    @IsEmail()
    email:string;

    @IsString()
    @IsNotEmpty()
    password:string
}

export class loginRequest{
    @IsEmail()
    email:string;

    @IsString()
    @IsNotEmpty()
    password:string
}