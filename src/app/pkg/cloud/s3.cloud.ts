import { config } from "dotenv"
import{ICloudProvider} from'./cloud.interface'
import { PutObjectCommand,DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { toSeconds } from "../utilis/time"

interface S3Config{
    region:string
    accessKey:string
    secretAccessKey:string
    bucketName:string
}

export class S3CloudProvider implements ICloudProvider{
    private client:S3Client
    private bucketName:string

    constructor(config:S3Config){
    this.client= new S3Client({
        region:config.region,
        credentials:{
            accessKeyId:config.accessKey,
            secretAccessKey:config.secretAccessKey
        }
        
    })
    this.bucketName=config.bucketName
}

 async deleteFile(key: string): Promise<void> {
  const commend = new DeleteObjectCommand({
    Bucket:this.bucketName,
    Key:key
  })
  await this.client.send(commend)



}
getFile(key:string):Promise<Buffer>{
    return Promise.resolve(new Buffer("88"))
}


 async uploadFile(file: Express.Multer.File, path: string): Promise<string> {
    const commend =  new PutObjectCommand({
        Bucket:this.bucketName,
        Body:file.buffer,
        ContentType:file.mimetype,
        Key:`${path}/$(newDate().toISOString()-${file.originalname})`
    })
    await this.client.send(commend)
    return commend.input.Key as string

}
async generatePresignedUrl(file: Partial<Express.Multer.File>, path: string):Promise<string>{
    const commend = new PutObjectCommand({
        Bucket:this.bucketName,
        Key:`${path}/${file.originalname}`,
        ContentType:file.mimetype
    })
   const url = await getSignedUrl(this.client,commend,{expiresIn:toSeconds(3,'minutes')})
    return url
}



}
