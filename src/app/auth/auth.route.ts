import { Router } from "express";
import  AuthController  from "./controller/auth.controller";
import authController from "./controller/auth.controller";
import authService from "./service/auth.service";
export const router = Router()


router.post('/register',AuthController.register)
router.post('/verify-account',authController.verifyAccount)
router.post('/login',authController.login)
router.post('/send-otp',authController.sendOtp)
router.post('/forget-password',authController.forgetPassword)
router.post('/reset-password',authController.resetPassword)
router.post('/refresh-token',authController.refreshToken)
router.post('logout',authController.logout)
router.post('/google',authController.loginWithGoogle)