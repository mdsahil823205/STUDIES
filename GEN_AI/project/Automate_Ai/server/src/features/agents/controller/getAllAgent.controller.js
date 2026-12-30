import AgentModel from "../model/agent.model.js"
const getAllAgents = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id || req.user?.userId;
        const agents = await AgentModel.find({ userId }).sort({ createdAt: -1 });
        return res.status(200).json({
            success: true,
            count: agents.length,
            agents,
        });
    } catch (error) {
        console.error("Get all agents error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch agents",
        });
    }
}
export default getAllAgents