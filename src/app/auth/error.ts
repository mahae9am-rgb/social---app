import { AppError } from "../../lib/error/error"

export const userAlreadtyExist = new AppError('user already Exist',401)
export const userNotExist = new AppError('user not found',400)
export const userAlreadyVerified = new AppError('user already verified',403)
export const userNotVerified = new AppError('user not verified',401)
export const otpExpiresin = new AppError('otp expires , please resend otp',400)
export const invalidCode= new AppError('invalid otp',401)

