import argon2 from "argon2"
import {env} from '../../lib/config/env'
import jwt,{ JwtPayload } from "jsonwebtoken"
import { TuserPayload } from "../../lib/interface/user.payload.interface"
import { toMs,toSeconds } from "../pkg/utilis/time"
import { Response } from "express"
export  async function hashPassword(password:string){
    return argon2.hash(password)
}

export async function comparePassword(password:string,hashPassword:string){
    return argon2.verify(hashPassword,password)
} 

export function generateAccessToken(payload:TuserPayload) {
    return jwt.sign(payload,env.jwt.accessSecret,{
        expiresIn:toSeconds(15,'minutes')
    })
    
}

export function generateRefreshToken(payload:TuserPayload){
    return jwt.sign(payload,env.jwt.refreshSecret,{
        expiresIn:toSeconds(7,'days')
    })
}

export function setCookies(res:Response,accessToken:string,refreshToken:string){
  res.cookie('access-token',accessToken,{
        httpOnly:true,
        maxAge:toSeconds(15,'minutes')
    })
    res.cookie('refresh-token',refreshToken,{
        httpOnly:true,
        maxAge:toSeconds(7,'days'),
        path:'/api/auth'
    })
}

 export default {generateAccessToken,generateRefreshToken,setCookies}

