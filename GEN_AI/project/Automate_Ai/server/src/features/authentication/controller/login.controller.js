import { sendAuthTokens } from "../../authentication/configs/sendAuthCookie.js";
import OtpModel from "../../authentication/model/otp.model.js";
import userModel from "../../authentication/model/user.model.js";
import { generateOtp, sendOtpEmail } from "../../authentication/utils/sendOtp.js";
import bcrypt from "bcryptjs";
// email+password login
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // 1. User dhundenge database se (+password zaroori hai kyunki schema mein select: false hai)
    const user = await userModel.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    // 2. Agar Google-only user hai (password set nahi hai)
    if (
      user.authProviders.includes("google") &&
      !user.authProviders.includes("local")
    ) {
      return res.status(400).json({
        success: false,
        message:
          "This account is linked with Google. Please use Continue with Google or Email OTP.",
      });
    }

    // 3.check karenge Account verified hai ya nahi kiya pata user register karte waqt otp nahi diya ho
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Account not verified. Please complete registration first.",
      });
    }

    // 4. Password match karenge kyu ki hum already ek method banaiye hue usermodel main compare password ka
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }
    // 5. Last login update + Access (15m) & Refresh (30d) cookies set karenge
    user.lastLoginAt = new Date();
    await sendAuthTokens(res, user);

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        authProviders: user.authProviders,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// email+otp login
export const sendLoginOtpController = async (req, res) => {
  try {
    const { email } = req.body;
    // 1. User exist karta hai ya nahi check karenge
    const user = await userModel.findOne({ email });
    // agar user nahi hai toh yeh dekha denge
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "No account found with this email. Please register first.",
      });
    }
    // aur user verified bhi nahi toh usko bolenge pehle regitser sahi se kar
    if (!user.isVerified) {
      return res.status(403).json({
        success: false,
        message: "Account not verified. Please complete registration first.",
      });
    }

    // 2. Purane login OTPs hatayenge (sirf latest OTP valid rahega)
    await OtpModel.deleteMany({ email, purpose: "login" });

    // 3. Naya OTP generate, hash form main aur save karenge otpmodel main
    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);
    await OtpModel.create({
      email,
      otpHash,
      purpose: "login",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
    });

    // 4. Email par login OTP bhejenge
    await sendOtpEmail(email, otp, "login");

    return res.status(200).json({
      success: true,
      message: "Login OTP sent to your email.",
      email,
    });
  } catch (error) {
    console.error("Send Login OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
