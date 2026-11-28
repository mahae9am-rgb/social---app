import { AppError } from "../error/error"
import{env} from '../config/env'
import{Request,Response,NextFunction} from 'express'
import jwt from 'jsonwebtoken'

interface JwtPayload{
    sub:string
    email:string
    role:string
}
export async function authGuard(
    req:Request,
    res:Response,
    _next:NextFunction
){
    try{
        const header= req.headers.authorization
        const token = header?.startsWith('Bearer ') ? header.split(' ')[1]:undefined
        if(!token){
            throw new AppError('no token provided',401)
        }

        const decode = jwt.verify(token,env.jwt.accessSecret) as JwtPayload
    req.user = decode
    _next()
    }
    catch(error){
        _next(error)
    }
    
}
