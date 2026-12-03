import {AppError} from './error'
import {Request,Response,NextFunction} from 'express'

export function globalErrorHandler(err:AppError,req:Request,res:Response,_next:NextFunction){
    console.error(err)

if(err.isOperational){
    return res.status(err.statusCode).json({
        message:err.message,
        success:false
    })
}
return res.status(500).json({
message:"something went wrong"
})

}
