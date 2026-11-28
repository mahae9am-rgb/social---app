import { JwtPayload } from "jsonwebtoken";
import { IUser } from "../../app/user/interface/user.interface";
import { AuthUser } from "../Types/express";


declare module 'express-serve-static-core'{
    interface Request{
        user?: AuthUser & Partial<IUser> & JwtPayload
    }
}
