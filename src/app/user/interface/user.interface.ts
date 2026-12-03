import { Types } from "mongoose"
import { Gender, Provider } from "../../auth/enum/auth.enum"

 export interface  IUser{
    userName:string,
    
    email:string,
    password:string,
    provider?:Provider,
    gender:Gender,
    isVerified:boolean,
    isDeleted:boolean,
    id?:Types.ObjectId,
    twoStepVerification?:boolean,
    profilePicturePath?:string,
    phoneNumber?:string,
    followers?:Types.ObjectId[],
    following?:Types.ObjectId[],
    isPrivate?:boolean,
    fcmToken:string[]
}

