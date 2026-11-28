import { S3CloudProvider } from "../../app/pkg/cloud/s3.cloud";
import { env } from "../config/env";
export const s3CloudProvider= new S3CloudProvider({
region : env.aws.region,
accessKey:env.aws.accessKey,
secretAccessKey:env.aws.secretAccessKey,
bucketName:env.aws.bucketName
})