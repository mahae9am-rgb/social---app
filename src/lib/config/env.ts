import 'dotenv/config'
import nodemailer from 'nodemailer'

export const env ={
    db:{
        url:process.env.DB_URL as string
    },
    google:{
        clientId:process.env.GOOGLE_CLIENT_ID||''
    },
    jwt:{
        accessSecret:process.env.JWT_ACCESS_SECRET||'',
        refreshSecret:process.env.JWT_REFRESH_SECRET||''
    },
    redis:{
        host:process.env.REDIS_HOST || '127.0.0.1',
        port:Number(process.env.REDIS_PORT) || 6379,
        password:process.env.REDIS_PASSWORD || undefined

    },
    mail:{
        host:process.env.MAIL_HOST||'',
        port:Number(process.env.MAIL_PORT)||587,
        user:process.env.MAIL_USER||'',
        pass:process.env.MAIL_PASS||'',
        fromEmail:process.env.MAIL_FROM||''
    },
    nodemailer:{
        user:process.env.NODEMAILER_USER,
        password:process.env.NODEMAILER_PASSWORD!

    },
    aws:{
        secretAccessKey:process.env.SECRET_KEY || " ",
        accessKey:process.env.ACCESS_KEY || " ",
        region:process.env.S3_REGION || " ",
        bucketName:process.env.S3_BUCKET_NAME||' '
    }
}