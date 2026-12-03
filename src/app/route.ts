import { Router } from "express";
import {  router as authRoute } from "./auth/auth.route"
import{router as userRoute} from './user/user.route'
import{router as postRoute} from './post/post.route'
import{router as commentRoute} from './comment/comment.route'
export const router=Router()

router.use('/auth',authRoute)

router.use('/user',userRoute)
router.use('/post',postRoute)
router.use('/comment',commentRoute)
