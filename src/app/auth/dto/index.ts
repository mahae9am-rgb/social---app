import { Gender } from "../enum/auth.enum";

export interface RegisterDto{
    userName:string
    email:string
    password:string
    gender:Gender
    phoneNumber?:string
}

export interface VerifyAccountDto{
    email:string,
    code:string
}

export interface LoginDto{
    email:string,
    password:string,
    fcmToken:string
}
export interface SendOtpDto{
    email:string
}
export interface forgetPasswordDto{
    email:string
}
export interface ResetPasswordDto{
    email:string
    NewPassword:string,
    code:string
}
export interface VerifyCodeToLogin{
    code:string
}
export interface LoginWithGoogleDto{
    idToken:string
}