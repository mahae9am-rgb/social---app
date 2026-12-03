import { inject, injectable } from "tsyringe";
import { s3CloudProvider } from "../../../lib/cloud/init";
import { AppError } from "../../../lib/error/error";
import { ICacheProvider } from "../../pkg/cache/cache.interface";
import { ICloudProvider } from "../../pkg/cloud/cloud.interface";
import {UserRepository } from "../repository/user.repository";
import { PutObjectCommand,DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { TOKENS } from "../../../lib/di/token";
import { S3CloudProvider } from "../../pkg/cloud/s3.cloud";
import { updateProfileDto } from "../dto";
import { isValidObjectId } from "mongoose";
import { userModel } from "../model/user.model";


@injectable()
export class UserService{
constructor(@inject(TOKENS.UserRepository) private readonly UserRepository:UserRepository,
             @inject(TOKENS.S3CloudProvider) private readonly cloudProvider:S3CloudProvider){

}

 uploadPrifiePicture = async(file:Express.Multer.File,userId?:string)=>{
const key = await this.cloudProvider.uploadFile(file,`user/${userId}`)
    await this.UserRepository.update({_id:userId},{profilePicturePath:key})  

}

generatePresigned = async (file:Partial<Express.Multer.File>,userId?:string)=>{
    return await this.cloudProvider.generatePresignedUrl(file,`users/${userId}`)
}

deleteProfilePicture = async (userId:string)=>{
    const user =  await this.UserRepository.getOne({_id:userId})
    if(!user?.profilePicturePath){
        throw new AppError('profile delete Successfully',404)
    }
    await this.cloudProvider.deleteFile(user?.profilePicturePath)
await this.UserRepository.update({_id:userId},{$unset:{profilePicturePath:''}})
}
getProfile = async(userId:string)=>{
    const user = await this.UserRepository.findById(userId)
    if(!user) throw new AppError('user not found',404)
        return user
}

updateProfile = async(userId:string,dto:updateProfileDto)=>{
   const{userName,gender,phoneNumber}=dto
   const updated = await this.UserRepository.update(
    {_id:userId},
    {userName,gender,phoneNumber},
    {new:true}
   )
   if(!updated) throw new AppError('user not found',404)
    const{password,...safeUser} = updated.toObject()
return safeUser
}
getUserProfile=async(myId:string,otherId:string)=>{
 if(!isValidObjectId(otherId)) throw new AppError('invalid user',401)
const other = await this.UserRepository.findById(otherId)
     if(!other) throw new AppError('user not found',401)
    const isFollower=other.followers?.some(id=>id.toString()===myId)
if(other.isPrivate&&myId!==otherId&& !isFollower){
    return {userName:other.userName,isPrivate:true}
}
return other
}

follow=async (myId:string,otherId:string)=>{
    if(myId===otherId) throw new AppError('you canot follow your self',401)
    const other = await this.UserRepository.findById(otherId)
    if(!other) throw new AppError('user not found',401)
     await userModel.updateOne({_id:myId},{$addToSet:{following:otherId}})
    await userModel.updateOne({_id:otherId},{$addToSet:{followers:myId}})
        
}
unFollow=async(myId:string,otherId:string)=>{
    if(!isValidObjectId(otherId)) throw new AppError('invalid user',401)
     await userModel.updateOne({_id:myId},{$pull:{following:otherId}})
    await userModel.updateOne({_id:otherId},{$pull:{followers:myId}})
        
}
searchUsers= async(myId:string,q:string)=>{
    if(!q)throw new AppError('search query is required',400)
        return userModel.find({
    userName:{$regex:q,$options:'i'},
    _id:{$ne:myId}
}).select('userName is private')
}

getSuggestion=async (myId:string)=>{
const me = await this.UserRepository.findById(myId)
if(!me) throw new AppError('user not found',404)
 const exclude=[myId,...(me.following ??[])]   
return userModel.find({id:{$nin:exclude}}).select('userName isPrivate').limit(10)

}
updatePrivacy=async(myId:string,isPrivate:unknown)=>{
    if(typeof isPrivate!=='boolean') throw new AppError('isPrivate must true or false',401)
        const updated = await this.UserRepository.update({_id:myId},{isPrivate},{new:true})
    if(!updated) throw new AppError('user not found',404)
        return {isPrivate:updated.isPrivate}
}




























}

