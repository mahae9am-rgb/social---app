import { IUser } from "../../app/user/interface/user.interface";
import { JwtPayload } from "jsonwebtoken";


export type TuserPayload= JwtPayload & Partial<IUser>