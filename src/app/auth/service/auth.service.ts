import {UserRepository}  from "../../user/repository/user.repository";
import { RegisterDto ,LoginDto,VerifyAccountDto,SendOtpDto,ResetPasswordDto,VerifyCodeToLogin, forgetPasswordDto} from "../dto";
import { invalidCode, otpExpiresin, userAlreadtyExist, userNotExist, userNotVerified } from "../error";
import { NodemailerProvider } from "../../pkg/email/nodemailer";
import { hashPassword,comparePassword,generateAccessToken,generateRefreshToken } from "../utilis";
import { generateOtpCode } from "../../../lib/utilis/error";
import { toSeconds } from "../../pkg/utilis/time";
import { MailProvider } from "../../pkg/email/mail.interface";
import { cacheProvider } from "../../../lib/cahce/init";
import { env } from "../../../lib/config/env";
import { AppError } from "../../../lib/error/error";
import { Provider } from "../enum/auth.enum";
import jwt from 'jsonwebtoken'
import {verifyGoogleToken} from './google.auth'
import { JwtPayload } from "jsonwebtoken";



export class AuthService{
    private twoStepVerficationKey = '2-step-verification'
    private sendOtpKey = 'otp:'
    private readonly  userRepository : UserRepository= new UserRepository()
    private readonly mailProvider : MailProvider
    constructor() {
  this.mailProvider = new NodemailerProvider({
    host: env.mail.host,
    port: env.mail.port,
    user: env.mail.user,
    pass: env.mail.pass,
    fromEmail: env.mail.fromEmail,
  });
}
 
   register=async(registerDto:RegisterDto) => {
    const user = await this.userRepository.findByEmail(registerDto.email)
    if(user){
        throw userAlreadtyExist
    }
    registerDto.password = await  hashPassword(registerDto.password)
    const createUser =  await this.userRepository.create(registerDto)
    const code = generateOtpCode()
    
await cacheProvider.set(`otp:verify:${registerDto.email}`, code, toSeconds(3, 'minutes'))
await this.mailProvider.sendEmail(
     registerDto.email,
    "otp verification",
    `<h1> your otp to verify new account is ${code}</h1>`

)
    return createUser

  }

 verifyAccount = async(verifyAccountDto:VerifyAccountDto)=>{
    const user = await this.userRepository.findByEmail(verifyAccountDto.email)
    if(!user){ throw userNotExist}
    if (user?.isVerified) throw userAlreadtyExist

const cachCode = await cacheProvider.get(`otp:verify:${verifyAccountDto.email}`)
     if(!cachCode) throw otpExpiresin
     if(cachCode!==verifyAccountDto.code) {throw invalidCode}
const updateUser = await this.userRepository.update({email:verifyAccountDto.email},{isVerified:true},{})
 await cacheProvider.del(`otp:verify:${verifyAccountDto.email}`)
return updateUser


}

login=async(loginDto:LoginDto)=>{
    console.log('body received:', loginDto)

const user = await this.userRepository.findByEmail(loginDto.email)
if(!user) throw userNotExist
if(user.isVerified===false) throw userNotVerified 

const match = await comparePassword(loginDto.password,user['password'])
if(!match){ 
    throw new AppError('wrong email or password ',401)
}

const jti=crypto.randomUUID()
const accessToken = generateAccessToken({sub:user.id,name:user.userName})
const refreshToken = generateRefreshToken({jti:jti,sub:user.id,name:user.userName})
await cacheProvider.set(`refreshToken:${jti}`,user.id,toSeconds(7,'days'))

//let cacheTTL = await cacheProvider.ttl(`login-tries:${email}`)
//cacheTries=cacheTries ??4
//const ttl = cacheTTL== -2 ? toSeconds(3,'minutes'):cacheTTL
// await cacheProvider.set(`login-tries:${email}`,cacheTries-1,cacheTTL)
return {accessToken,refreshToken}
}

async sendOtp(sendOtpCode:SendOtpDto){

    const user = await this.userRepository.findByEmail(sendOtpCode.email)
    if(!user) throw userNotExist
       const code = generateOtpCode()
    await cacheProvider.set(`otp:verify:${sendOtpCode.email}`, code, toSeconds(3, 'minutes'))
       await this.mailProvider.sendEmail(
        sendOtpCode.email,
        "new otp",
        `<h1>your new otp is ${code}</h1>`
       )       
}

async forgetPassword(forgetPassword:forgetPasswordDto){
    const user = await this.userRepository.findByEmail(forgetPassword.email)
    if(!user) return 
    const code = generateOtpCode()
    await cacheProvider.set(`otp:reset:${forgetPassword.email}`,code,toSeconds(3,'minutes'))
    await this.mailProvider.sendEmail(
        forgetPassword.email,
        "reset password",
        `<h1>your reset code is${code}</h1>`
    )
}
async resetPassword(resetPassword:ResetPasswordDto){
    const cached = await cacheProvider.get(`otp:reset:${resetPassword.email}`)
    if(!cached) throw otpExpiresin
    if(cached!==resetPassword.code) throw invalidCode
    const hashed = await hashPassword(resetPassword.NewPassword)
    await this.userRepository.update({email:resetPassword.email},{password:hashed},{})
     await cacheProvider.del(`otp:reset:${resetPassword.email}`)
}


 async  loginWithGoogle(idToken:string) {
    const payload = await verifyGoogleToken(idToken)
   if(!payload){
    throw new AppError ('no payload provided',401)
   }
   let user = await this.userRepository.findByEmail(payload.email as string)
   if(!user){ 
    user=await this.userRepository.create({
        userName:payload.name,
        email:payload.email,
        provider:Provider.GOOGLE,
        isVerified:true
    })
   }
   
const jti=crypto.randomUUID()
const accessToken = generateAccessToken({sub:user.id,name:user.userName})
const refreshToken = generateRefreshToken({jti:jti,sub:user.id,name:user.userName})
await cacheProvider.set(`refreshToken:${jti}`,user.id,toSeconds(7,'days'))
return {
    accessToken,refreshToken
}
}



async refreshToken(token:string){
let payload : JwtPayload
try{
    payload = jwt.verify(token,env.jwt.refreshSecret) as JwtPayload

}catch(error){
    throw new AppError('invalid refresh token',401)
}
const stored = await cacheProvider.get(`refreshToken:${payload.jti}`)
if(!stored) throw new AppError('refresh token revoked or expired',409)
    await cacheProvider.del(`reffreshToken:${payload.jti}`)


const jti=crypto.randomUUID()
const accessToken = generateAccessToken({sub:payload.sub,name:payload.userName})
const refreshToken = generateRefreshToken({jti,sub:payload.sub,name:payload.userName})
await cacheProvider.set(`refreshToken:${jti}`, payload.sub as string ,toSeconds(7,'days'))
return { accessToken,refreshToken}


 }
 async logout(token:string){
    let payload:JwtPayload
    try{
        payload = jwt.verify(token,env.jwt.refreshSecret) as JwtPayload
     }
      catch(error){
            throw new AppError('invalid refresh token',401)
        }
        await cacheProvider.del(`refreshToken:${payload.jti}`)
    
 }


}
export default new AuthService()

 










