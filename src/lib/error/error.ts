export class AppError extends Error{
    public statusCode:number
    public isOperational: Boolean
    constructor(message:string,statusCode:number,isOperational:Boolean=true){
        super(message)
        this.statusCode=statusCode,
        this.isOperational=isOperational
        Error.captureStackTrace(this,this.constructor)
    }
}
