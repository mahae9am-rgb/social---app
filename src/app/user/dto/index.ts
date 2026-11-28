import {Gender} from '../../auth/enum/auth.enum'


export interface updateProfileDto{
    userName?:string,
    gender:Gender,
    phoneNumber?:string
}