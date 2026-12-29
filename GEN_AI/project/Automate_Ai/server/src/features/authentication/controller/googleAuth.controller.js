import { OAuth2Client } from "google-auth-library";
import config from "../../../configs/config.js";
import { sendAuthTokens } from "../../authentication/configs/sendAuthCookie.js";
import userModel from "../../authentication/model/user.model.js";

const googleClient = new OAuth2Client(config.GOOGLE_CLIENT_ID);

const googleAuthController = async (req, res) => {
    try {
        const { idToken } = req.body;
        if (!idToken) {
            return res.status(400).json({
                success: false,
                message: "Google ID token is required.",
            });
        }

        // 1. Google ke server se jo token aayega usko verify karenge
        const ticket = await googleClient.verifyIdToken({
            idToken,
            audience: config.GOOGLE_CLIENT_ID,
        });

        const payload = ticket.getPayload();
        if (!payload) {
            return res.status(401).json({
                success: false,
                message: "Invalid Google token.",
            });
        }

        const { sub: googleId, email, name, picture, email_verified } = payload;
        // 2. Unverified Google email ko block karenge
        if (!email_verified || !email) {
            return res.status(400).json({
                success: false,
                message: "Google email is not verified.",
            });
        }

        const normalizedEmail = email.toLowerCase().trim();

        // 3. User dhundenge (pehle googleId se, ya phir email se)
        let user = await userModel.findOne({
            $or: [{ googleId }, { email: normalizedEmail }],
        });
        // user hone pe yeh sab karenge
        if (user) {
            if (!user.googleId) user.googleId = googleId;
            if (!user.authProviders.includes("google")) {
                user.authProviders.push("google");
            }
            if (!user.avatar && picture) user.avatar = picture;
            user.isVerified = true;
        } else {
            // Naya user create karo
            user = await userModel.create({
                name: name || normalizedEmail.split("@")[0],
                email: normalizedEmail,
                googleId: googleId,
                avatar: picture || "",
                authProviders: ["google"],
                isVerified: true,
                lastLoginAt: new Date(),
            });
        }
        // 4. Access (15m) aur Refresh (30d) cookies set karenge (andar user.save() ho jayega)
        await sendAuthTokens(res, user);
        return res.status(200).json({
            success: true,
            message: "Google login successful.",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                authProviders: user.authProviders,
            },
        });
    } catch (error) {
        console.error("Google Auth Error:", error);
        return res.status(401).json({
            success: false,
            message: "Google authentication failed. Please try again.",
        });
    }
};

export default googleAuthController