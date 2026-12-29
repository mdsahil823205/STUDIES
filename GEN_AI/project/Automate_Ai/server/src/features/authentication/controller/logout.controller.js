import { cookieOptions, hashToken } from "../../authentication/configs/sendAuthCookie.js";
import userModel from "../../authentication/model/user.model.js";

const logoutController = async (req, res) => {
    try {
        const refreshToken = req.cookies?.refreshToken;
        if (refreshToken) {
            await userModel.updateOne(
                { refreshTokenHash: hashToken(refreshToken) },
                { $set: { refreshTokenHash: null } },
            );
        }
        res.clearCookie("accessToken", cookieOptions(0));
        res.clearCookie("refreshToken", cookieOptions(0));
        return res.status(200).json({
            success: true,
            message: "Logged out successfully",
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export default logoutController