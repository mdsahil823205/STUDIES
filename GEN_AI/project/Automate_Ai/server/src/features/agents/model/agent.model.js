import mongoose from "mongoose";

const agentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    name: {
        type: String,
        required: [true, "Agent name is required"],
        trim: true,
        maxlength: 60,
    },
    description: {
        type: String,
        trim: true,
        default: "",
        maxlength: 250,
    },
    instructions: {
        type: String,
        required: [true, "Instructions are required"],
        trim: true,
    },
    knowledgeBase: {
        type: String,
        trim: true,
        default: "",
    },
    tone: {
        type: String,
        enum: ["professional", "casual", "friendly", "creative"],
        default: "friendly",
    },
    tools: [
        {
            type: String,
            trim: true
        },
    ],
    isActive: {
        type: Boolean,
        default: true,
    },
}, { timestamps: true })
const AgentModel = mongoose.model("Agent", agentSchema);
export default AgentModel