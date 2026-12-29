import mongoose from "mongoose";

const otpSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    otpHash: {
      type: String,
      required: true, // Plain OTP ki jagah bcrypt hash store karenge
    },
    purpose: {
      type: String,
      enum: ["register", "login"],
      required: true,
    },
    attempts: {
      type: Number,
      default: 0, // Max 5 galat tries ke baad reject karnenge
    },
    expiresAt: {
      type: Date,
      required: true,
      default: () => new Date(Date.now() + 5 * 60 * 1000), // 5 minute validity
      index: { expires: 0 }, // Expiry time aate hi MongoDB auto-delete kar dega
    },
  },
  { timestamps: true }
);

const OtpModel = mongoose.model("Otp", otpSchema);
export default OtpModel