import { Router } from "express";
import {  router as authRoute } from "./auth/auth.route"
import{router as userRoute} from './user/user.route'
export const router=Router()

router.use('/auth',authRoute)


//router.use('/comment',)
router.use('/user',userRoute)
//router.use('/post',)
