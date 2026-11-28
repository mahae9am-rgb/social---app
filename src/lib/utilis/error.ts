import crypto from 'crypto'

export function generateOtpCode(){
    return crypto.randomInt(10000,999999).toString()
}





