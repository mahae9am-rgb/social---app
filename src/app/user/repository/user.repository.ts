import { IUser } from "../interface/user.interface";
import { userDocument, userModel } from "../model/user.model";
import { abstractRepository } from "../../../lib/db/acbstract.repository";

export class UserRepository extends abstractRepository<IUser>{
constructor(){
super(userModel)    
}

async findByEmail(email:string):Promise<userDocument | null >{
    return userModel.findOne({email:email})
}
async findById(id:string):Promise<userDocument | null>{
    return userModel.findById(id).select('-password')
}


}



// singel one copy >> class
export default new UserRepository()