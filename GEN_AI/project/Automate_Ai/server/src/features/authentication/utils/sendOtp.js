import config from "../../../configs/config.js";
import crypto from "crypto";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: config.EMAIL_USER, // Aapka Gmail address
    pass: config.EMAIL_PASS, // Google 16-digit App Password
  },
});

export const generateOtp = () => {
  return crypto.randomInt(100000, 999999).toString(); // 6 digit otp
};

export const sendOtpEmail = async (email, otp, purpose = "register") => {
  const subject =
    purpose === "register"
      ? "Verify your AutomateAi account"
      : "Your AutomateAi login OTP";

  try {
    const info = await transporter.sendMail({
      from: `"AutomateAi" <${config.EMAIL_USER}>`,
      to: email,
      subject,
      html: `
        <div style="font-family: sans-serif; max-width: 480px; margin: auto; padding: 24px; border: 1px solid #eee; border-radius: 8px;">
          <h2 style="margin-top: 0;">${subject}</h2>
          <p>Your 6-digit OTP is:</p>
          <div style="font-size: 32px; font-weight: bold; letter-spacing: 8px; padding: 12px 0;">
            ${otp}
          </div>
          <p style="color: #555; font-size: 14px;">
            This code expires in <strong>5 minutes</strong>. If you didn't request this, you can safely ignore this email.
          </p>
        </div>
      `,
    });

    console.log("✅ Email sent:", info.messageId);
  } catch (error) {
    console.error("Failed to send OTP email:", error);
    throw new Error("Could not send OTP email. Please try again.");
  }
};