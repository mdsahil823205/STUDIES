import jwt from "jsonwebtoken";
import config from "../../../configs/config.js";
import userModel from "../../authentication/model/user.model.js";
import { cookieOptions, hashToken } from "../../authentication/configs/sendAuthCookie.js";

const refreshTokenController = async (req, res) => {
    try {
        // 1. frontend se refresh token laayenge
        const refreshToken = req.cookies?.refreshToken;
        // agar nahi hai toh login karwa ke new refresh token banawaiyenge user se
        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token missing. Please login again.",
            });
        }
        // 2. Refresh token verify karenge
        const decoded = jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);

        // 3. DB mein stored hash se match karenge
        const user = await userModel
            .findById(decoded.userId)
            .select("+refreshTokenHash");
        // ab check karenge ki kiya yeh wahi refresh token hai jo mera database main hai agar nahi hai toh yahi rok denge
        if (!user || user.refreshTokenHash !== hashToken(refreshToken)) {
            return res.status(401).json({
                success: false,
                message: "Invalid or revoked refresh token. Please login again.",
            });
        }
        // 3. Naya 15m access token create karenge
        const newAccessToken = jwt.sign(
            { userId: user._id, email: user.email },
            config.ACCESS_TOKEN_SECRET,
            { expiresIn: "15m" },
        );
        // banne ke baad hum cookie main newAccessToken bhejenge
        res.cookie("accessToken", newAccessToken, cookieOptions(15 * 60 * 1000));
        return res.status(200).json({
            success: true,
            message: "Access token refreshed",
        });
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Session expired. Please login again.",
        });
    }
};

export default refreshTokenController