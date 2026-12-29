import OtpModel from "../../authentication/model/otp.model.js";
import userModel from "../../authentication/model/user.model.js";
import { sendAuthTokens } from "../../authentication/configs/sendAuthCookie.js";
import bcrypt from "bcryptjs";

const verifyOtpController = async (req, res) => {
  try {
    const { email, otp, purpose = "register" } = req.body;
    // 1. Latest OTP dhundhenge database se
    const otpRecord = await OtpModel.findOne({ email, purpose }).sort({
      createdAt: -1,
    });
    if (!otpRecord || otpRecord.expiresAt < new Date()) {
      return res.status(400).json({
        success: false,
        message: "OTP expired or not found. Please request a new one.",
      });
    }
    // 2. Max 5 galat attempts check karenge (brute-force protection)
    if (otpRecord.attempts >= 5) {
      await OtpModel.deleteOne({ _id: otpRecord._id });
      return res.status(429).json({
        success: false,
        message: "Too many wrong attempts. Please request a new OTP.",
      });
    }

    // 3. OTP compare karenge
    const isMatch = await bcrypt.compare(otp, otpRecord.otpHash);
    if (!isMatch) {
      otpRecord.attempts += 1;
      await otpRecord.save();
      return res.status(400).json({
        success: false,
        message: `Invalid OTP. ${5 - otpRecord.attempts} attempts left.`,
      });
    }
    // 4. User fetch karke verify mark karenge
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    user.isVerified = true;
    user.lastLoginAt = new Date();
    // 5. OTP single-use hai -> jaise hi verify hoga waise hi delete kar denge
    await OtpModel.deleteMany({ email, purpose });

    // 6. Access (15m) aur Refresh (30d) token cookies set karenge
    await sendAuthTokens(res, user);
    return res.status(200).json({
      success: true,
      message:
        purpose === "register"
          ? "Account verified and registered in successfully."
          : "Login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        authProviders: user.authProviders,
      },
    });
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

export default verifyOtpController;
