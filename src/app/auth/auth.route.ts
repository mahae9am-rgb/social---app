import { Router } from "express";
import { container } from "tsyringe";
import { TOKENS } from "../../lib/di/token";
import { AuthController } from "./controller/auth.controller";

export const authController = container.resolve<AuthController>(TOKENS.AuthController)
export const router = Router()


router.post('/register',authController.register)
router.post('/verify-account',authController.verifyAccount)
router.post('/login',authController.login)
router.post('/send-otp',authController.sendOtp)
router.post('/forget-password',authController.forgetPassword)
router.post('/reset-password',authController.resetPassword)
router.post('/refresh-token',authController.refreshToken)
router.post('/logout',authController.logout)
router.post('/google',authController.loginWithGoogle)