import { Router } from "express";
import { multerUploadSingleFile } from "../../lib/media/multer";
import  userController  from "./controller/user.controller";
import { authGuard } from "../../lib/guard/auth.guard";
import authController from "../auth/controller/auth.controller";
import userRepository from "./repository/user.repository";

export const router = Router()

router.post('/users/profile',multerUploadSingleFile('pp'),userController.uploadFilePicture)
router.get('/profile',authGuard,userController.getProfile)
router.patch('/profile',authGuard,userController.updateProfile)

router.get('/:id',authGuard,userController.getProfile)
router.patch('/profile',authGuard,userController.getProfile)
router.patch('/privacy',authGuard,userController.updatePrivacy)
router.get('/search',authGuard,userController.search)
router.get('/suggestions',authGuard,userController.suggestions)

router.post('/:id/follow',authGuard,userController.follow)
router.delete('/:id/follow',authGuard,userController.unfollow)
router.get('/:id',authGuard,userController.getUserProfile)


