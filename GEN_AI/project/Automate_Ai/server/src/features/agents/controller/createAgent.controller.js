import AgentModel from "../model/agent.model.js"
const createAgent = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id || req.user?.userId;
        const { name, description, instructions, knowledgeBase, tone, tools } = req.body;
        if (!name?.trim() || !instructions?.trim()) {
            return res.status(400).json({
                success: false,
                message: "Name and instructions are required",
            });
        }
        const agent = await AgentModel.create({
            userId,
            name: name.trim(),
            description: description?.trim() || "",
            instructions: instructions.trim(),
            knowledgeBase: knowledgeBase?.trim() || "",
            tone,
            tools: Array.isArray(tools) ? tools : [],
        })
        return res.status(201).json({
            success: true,
            message: "Agent created successfully",
            agent,
        });
    } catch (error) {
        console.error("Create agent error:", error);
        return res.status(500).json({
            success: false,
            message: error.message || "Failed to create agent",
        });
    }
}

export default createAgent

