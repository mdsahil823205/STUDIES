import express from "express";
import {
  loginValidator,
  registerValidator,
  sendOtpValidator,
  verifyOtpValidator,
} from "../../authentication/validator/auth.validator.js";

import authMiddleware from "../../authentication/middleware/auth.middleware.js";
import { registerController } from "../../../features/authentication/controller/register.controller.js";
import { loginController, sendLoginOtpController, } from "../../../features/authentication/controller/login.controller.js";
import verifyOtpController from "../../../features/authentication/controller/verifyOtpController.controller.js";
import googleAuthController from "../../../features/authentication/controller/googleAuth.controller.js";
import getMeController from "../../../features/authentication/controller/getMe.controller.js";
import logoutController from "../../../features/authentication/controller/logout.controller.js";
import refreshTokenController from "../../../features/authentication/controller/refreshToken.controller.js";

const router = express.Router();

// ==================== Register ====================
router.post("/register", registerValidator, registerController);
// Verify OTP (works for both register and login)
router.post("/verify-otp", verifyOtpValidator, verifyOtpController);

// ==================== Login ====================
// Email + Password
router.post("/login", loginValidator, loginController);
// Email + OTP
router.post("/login/send-otp", sendOtpValidator, sendLoginOtpController);
// Google OAuth
router.post("/google", googleAuthController);

// ==================== Fetch User ====================
router.get("/me", authMiddleware, getMeController);

// ==================== Logout ====================
router.post("/logout", logoutController);

// ==================== Refresh Token ====================
router.post("/refresh", refreshTokenController);

export default router;