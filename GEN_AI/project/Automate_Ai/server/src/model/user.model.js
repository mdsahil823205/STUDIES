import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      default: null, // Google-only users ke liye null
      select: false, // Normal query mein password return nahi hoga
    },
    googleId: {
      type: String,
      unique: true,
      sparse: true, // default: null hataya taaki duplicate null error na aaye
    },
    avatar: {
      type: String,
      default: "",
    },
    authProviders: {
      type: [String],
      enum: ["local", "google"],
      default: [],
    },
    isVerified: {
      type: Boolean,
      default: false, // Register OTP verify ya Google login par true
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    refreshTokenHash: {
      type: String,
      default: null,
      select: false,
    },
  },
  { timestamps: true }
);

// Password ko hash karne ke liye jab bhi password save ya update hoga
userSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// Compare password
userSchema.methods.comparePassword = async function (password) {
  if (!this.password) return false;
  return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("User", userSchema);
export default userModel;