import {  Request,Response,NextFunction } from "express";
  import userService,{UserService} from "../service/user.service";
import {inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";


export class UserController{
private readonly userService: UserService = userService

uploadFilePicture = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const userId = req.user?.id
        if(!userId) 
            return res.json({message:"Unauthorized",success:false})
        await this.userService.uploadPrifiePicture(req.file as Express.Multer.File,userId.toString()) 
        res.json({message:'profile picture upload',Success:true})

    }catch(error){
        next(error)
    }
}

generatePresignedUrl = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const {fileName,contentType}= req.body
        const url = await this.userService.generatePresigned({
            mimetype:contentType,
            originalname:fileName,
        
        })
        res.status(200).json({message:'generate successfully',success:true,data:url})
    }catch(error){
        next(error)
    }

}
deleteProfilePicture = async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const userId = req.user?.id
        if(!userId) 
            return res.json({message:"Unauthorized",success:false})
        const user = await this.userService.deleteProfilePicture(userId.toString())
        res.json({message:'profile picture deleted successfully',success:true})
    }catch(error){
        next(error)
    }
}
getProfile = async(req:Request,res:Response)=>{
    const user = await this.userService.getProfile(req.user!.sub)
    res.status(200).json({message:'profile fetched',data:user})
}
updateProfile=async(req:Request,res:Response)=>{
    const user=await this.userService.updateProfile(req.user!.sub,req.body)
    res.status(200).json({message:'profile updated',data:user})
}

getUserProfile=async(req:Request,res:Response)=>{
    const data = await this.userService.getUserProfile(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'profile fetched',data})
}
follow=async(req:Request,res:Response)=>{
    await this.userService.follow(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'folllowed successfully'})
}

unfollow=async(req:Request,res:Response)=>{
    await this.userService.unFollow(req.user!.sub,req.params.id as string)
    res.status(200).json({message:'unfollowed successfully'})
}

search=async(req:Request,res:Response)=>{
    const data= await this.userService.searchUsers(req.user!.sub,String(req.query.q ?? ''))
res.status(200).json({message:'search Results',data})
 
}

suggestions=async (req:Request,res:Response)=>{
    const data=await this.userService.getSuggestion(req.user!.sub)
    res.status(200).json({message:'privacy updated',data})

}
updatePrivacy=async (req:Request,res:Response)=>{
    const data= await this.userService.updatePrivacy(req.user!.sub,req.body.isPrivate)
    res.status(200).json({message:'Privacy updated',data})
}



}


export default new UserController()


