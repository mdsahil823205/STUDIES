import { ToolNode } from "@langchain/langgraph/prebuilt";
import { geminillm } from "./llm.js";
import { END } from "@langchain/langgraph";
import allTools from "./tool.js";

export const agentNode = async (state) => {
    const response = await geminillm.invoke(state.messages)
    return { messages: [response] }
};
export const toolNode = new ToolNode(allTools);

export const shouldContinue = (state) => {
    const lastMessage = state.messages[state.messages.length - 1]
    if (lastMessage?.tool_calls && lastMessage?.tool_calls.length > 0) {
        return "tools_node"
    } else { return "__end__" || END }
}
