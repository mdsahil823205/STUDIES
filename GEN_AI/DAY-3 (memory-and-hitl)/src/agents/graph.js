import { MemorySaver, MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { agentNode, shouldContinue, toolNode } from "./nodes.js";
import { dbCheckpointer } from "./memory.js";

// with inbuiltState MessagesAnnotation  and inbuilt memory with MemorySaver()
const checkpointer = dbCheckpointer
const graph = new StateGraph(MessagesAnnotation)
    .addNode("agent_node", agentNode)
    .addNode("tools_node", toolNode)
    .addEdge("__start__", "agent_node")
    .addConditionalEdges("agent_node", shouldContinue)
    .addEdge("tools_node", "agent_node")
    .compile({ checkpointer: checkpointer })


export default graph