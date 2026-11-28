// response express types

import { JwtPayload } from "jsonwebtoken"
import { IUser } from "../../app/user/interface/user.interface"

export interface AuthUser{
    sub:string
    email:string
    role:string
}

declare module 'express-serve-static-core'{
    interface Request{
        user?:AuthUser&JwtPayload&Partial<IUser>
    }
}