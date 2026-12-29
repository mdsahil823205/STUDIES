import bcrypt from "bcryptjs";
import OtpModel from "../../authentication/model/otp.model.js";
import userModel from "../../authentication/model/user.model.js";
import { generateOtp, sendOtpEmail } from "../../authentication/utils/sendOtp.js";
export const registerController = async (req, res) => {
  try {
    // 1. Validated data laaiyenge frontend se and req.body me clean hoke aayegi
    const { name, email, password } = req.body;
    // 2. Check karenge ki user pehle se exist karta hai ya nahi
    let user = await userModel.findOne({ email });
    if (user) {
      if (user.isVerified) {
        const isGoogleOnly =
          user.authProviders.includes("google") &&
          !user.authProviders.includes("local");
        return res.status(409).json({
          success: false,
          message: isGoogleOnly
            ? "User exists with Google, please login with Google."
            : "User already exists.",
        });
      }
      // Agar pehle register kiya tha par OTP verify nahi kiya -> update karke fresh OTP bhejo
      user.name = name;
      user.password = password;
      if (!user.authProviders.includes("local")) {
        user.authProviders.push("local");
      }
      await user.save();
    } else {
      // 3. Naya unverified user create karenge
      user = await userModel.create({
        name,
        email,
        password, // pre("save") hook auto-hash karega
        authProviders: ["local"],
        isVerified: false,
      });
    }
    // 4. Purane register OTPs delete karenge (sirf latest OTP valid rahega)
    await OtpModel.deleteMany({ email, purpose: "register" });
    // 5. Naya 6-digit OTP generate, hash aur save karenge otpModel main
    const otp = generateOtp();
    const otpHash = await bcrypt.hash(otp, 10);
    await OtpModel.create({
      email,
      otpHash,
      purpose: "register",
      expiresAt: new Date(Date.now() + 5 * 60 * 1000), // 5 minutes
    });
    // 6. Email par OTP bhejenge
    await sendOtpEmail(email, otp, "register");
    return res.status(201).json({
      success: true,
      message:
        "OTP sent to your email. Please verify to complete registration.",
      email,
    });
  } catch (error) {
    console.error("Register Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};
