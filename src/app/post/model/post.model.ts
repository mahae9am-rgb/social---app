import { model, Schema, Types} from "mongoose"

export interface IPost{
    content:string,
    title:string,
    userId:Types.ObjectId,
    allowComments:Boolean,
    reactionsCount:number

}
const schema =  new Schema<IPost>({
    content:{
        type:String,
        required:true,
        trim:true,
        minLength:6,
        maxLength:900
    },
    title:{
        type:String,
        required:true
    },
    userId:{
        type:Schema.Types.ObjectId,
        ref:'userModel',
        required:true
    },

    allowComments:{
        type:Number,
        default:false
    },
    reactionsCount:{
        type:Number,
        default:0
    }
    

})

export const postModel = model<IPost>("Post",schema)