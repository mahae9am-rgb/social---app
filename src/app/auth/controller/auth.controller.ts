import {Request,Response, NextFunction } from "express"
import {AuthService} from "../service/auth.service"
import { TOKENS } from "../../../lib/di/token"
import { inject,injectable } from "tsyringe"
@injectable()
 export class AuthController{
    constructor(@inject(TOKENS.AuthService) private authService:AuthService ){}

    register = async(req:Request,res:Response,next:NextFunction)=>{
       try{
         const user = await this.authService.register(req.body)
        res.status(200).json({message:'uer create successfully',data:user})
    }catch(error){
        next(error)
    }
       }
    verifyAccount = async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const user = await this.authService.verifyAccount(req.body)
            res.status(200).json({message:'account verified',data:user})
        }catch(error){next(error)}
    }
    login= async(req:Request,res:Response,next:NextFunction)=>{
        try{
            const tokens =  await this.authService.login(req.body)
            res.status(200).json({message:"login successfully",data:tokens})

        }catch(error){next(error)}
    }
   sendOtp =async(req:Request,res:Response,next:NextFunction)=>{
    try{
 await this.authService.sendOtp(req.body)
 res.status(200).json({message:'send otp done'})
} 
catch(error){
    next(error)
}
    }
forgetPassword=async(req:Request,res:Response,next:NextFunction)=>{
    try{
        await this.authService.forgetPassword(req.body)
        res.status(200).json({message:'code was sent'})
    }catch(error){
        next(error)
    }
}
resetPassword = async(req:Request,res:Response,next:NextFunction)=>{
try{
    await this.authService.resetPassword(req.body)
    res.status(200).json({message:"your newpass done"})

}catch(error){
}

}
loginWithGoogle = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const tokens=await this.authService.loginWithGoogle(req.body.idToken)
        res.status(200).json({message:"login successfully",data:tokens})

    }catch(error){
        next(error)
    }
}

    refreshToken = async(req:Request,res:Response,next:NextFunction)=>{
        const tokens = await this.authService.refreshToken(req.body.refreshToken)
        res.status(200).json({message:'token refreshed',data:tokens})
    }

    logout = async(req:Request,res:Response,next:NextFunction)=>{
        try{
            await this.authService.logout(req.body.refreshToken)
            res.status(200).json({message:'log out successfully'})

        }catch(error) {next(error)}
    }

}

