export const getMeController = async (req, res) => {
    try {
        // middleware se req.user aayega user name ka variable main rakh denge
        const user = req.user;
        return res.status(200).json({
            success: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
                authProviders: user.authProviders,
                isVerified: user.isVerified,
                lastLoginAt: user.lastLoginAt,
            },
        });
    } catch (error) {
        console.error("Get Me Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};
export default getMeController
