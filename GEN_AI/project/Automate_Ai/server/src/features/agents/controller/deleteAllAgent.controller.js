import AgentModel from "../model/agent.model.js";

const deleteAllAgents = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id || req.user?.userId;

        const result = await AgentModel.deleteMany({ userId });

        return res.status(200).json({
            success: true,
            message: `${result.deletedCount} agent(s) deleted successfully`,
            deletedCount: result.deletedCount,
        });
    } catch (error) {
        console.error("Delete all agents error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to delete agents",
        });
    }
};

export default deleteAllAgents;