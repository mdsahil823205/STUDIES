import jwt from "jsonwebtoken"
import userModel from "../../authentication/model/user.model.js"
import config from "../../../configs/config.js"
const authMiddleware = async (req, res, next) => {
    try {
        // 1. Cookie se accessToken nikalenge
        const accessToken = req.cookies?.accessToken;
        if (!accessToken) {
            return res.status(401).json({
                success: false,
                message: "Access token missing. Please login.",
            });
        }

        // 2. Token verify karaiyenge
        const decoded = jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET);
        // 3. DB se fresh user data fetch karenge (password aur refreshTokenHash select: false hain)
        const user = await userModel.findById(decoded.userId);
        // agar user nahi mila toh bolenge login karo 
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found. Please login again.",
            });
        }
        // 4. req.user mein attach karke next controller par bhej denge
        req.user = user
        next();
    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                success: false,
                message: "Access token expired.",
            });
        }

        return res.status(401).json({
            success: false,
            message: "Invalid access token.",
        });
    }
}

export default authMiddleware