import jwt from "jsonwebtoken";
import crypto from "crypto";
import config from "../../../configs/config.js";
// 1. token ko hashform main karenge taaki databse main hashform main store karenge
export const hashToken = (token) => {
    return crypto.createHash("sha256").update(token).digest("hex");
};
// 2. Cookie banaiyenge
export const cookieOptions = (maxAge) => ({
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge,
});
// 3. refresh token jo 30 din ke liye rahega aur access token jo har 15 minute main generate hog
export const sendAuthTokens = async (res, user) => {
    const accessToken = jwt.sign(
        { userId: user._id, email: user.email },
        config.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m" },
    );
    const refreshToken = jwt.sign(
        { userId: user._id },
        config.REFRESH_TOKEN_SECRET,
        { expiresIn: "30d" },
    );
    //4.  Refresh token ka hash DB mein save karenge (verify/revoke ke liye)
    user.refreshTokenHash = hashToken(refreshToken);
    await user.save();

    // 5. cookies main token bhejenge 
    res.cookie("accessToken", accessToken, cookieOptions(15 * 60 * 1000));
    res.cookie("refreshToken", refreshToken, cookieOptions(30 * 24 * 60 * 1000));
};
