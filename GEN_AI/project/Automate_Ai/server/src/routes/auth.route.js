import express from "express";
import { registerController } from "../controllers/authentication/register.controller.js";
import {
  loginValidator,
  registerValidator,
  sendOtpValidator,
  verifyOtpValidator,
} from "../validator/auth.validator.js";
import refreshTokenController from "../controllers/authentication/refreshToken.controller.js";
import logoutController from "../controllers/authentication/logout.controller.js";
import verifyOtpController from "../controllers/authentication/verifyOtpController.controller.js";
import {
  loginController,
  sendLoginOtpController,
} from "../controllers/authentication/login.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import getMeController from "../controllers/authentication/getMe.controller.js";
import googleAuthController from "../controllers/authentication/googleAuth.controller.js";
const router = express.Router();
// //====================register===================================================
router.post("/register", registerValidator, registerController);
// verify otp work with both register and login
router.post("/verify-otp", verifyOtpValidator, verifyOtpController);

//====================login===================================================
// login with 2 method and continue with google method also
// email+passwod
router.post("/login", loginValidator, loginController);
// email+otp
router.post("/login/send-otp", sendOtpValidator, sendLoginOtpController);
// google authentication
router.post("/google", googleAuthController);

//====================fetch User===================================================
router.get("/me", authMiddleware, getMeController);

//====================log out===================================================
router.post("/logout", logoutController);

//====================refresh token===================================================
// refresh token to generate for access token
router.post("/refresh", refreshTokenController);

export default router;
