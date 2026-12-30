import mongoose from "mongoose";
import AgentModel from "../model/agent.model.js"
 const getSingleAgentById = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id || req.user?.userId;
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid agent ID",
            });
        }

        const agent = await AgentModel.findOne({ _id: id, userId });

        if (!agent) {
            return res.status(404).json({
                success: false,
                message: "Agent not found",
            });
        }

        return res.status(200).json({
            success: true,
            agent,
        });
    } catch (error) {
        console.error("Get single agent error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch agent",
        });
    }
};

export default getSingleAgentById