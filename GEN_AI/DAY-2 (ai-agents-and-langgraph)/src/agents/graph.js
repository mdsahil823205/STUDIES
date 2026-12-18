// LangGraph ka ready-made node import kar rahe hain jo AI ke maange hue tools ko execute karta hai
import { ToolNode } from "@langchain/langgraph/prebuilt";

// Apna Gemini LLM instance import kar rahe hain (jismein tools pehle se bind hain)
import geminillm from "./llm.js";

// Saare custom tools ka array import kar rahe hain (jaise additionTool, multiplyTool)
import allTools from "./tools.js";

// Graph banane ke liye StateGraph aur chat messages manage karne ke liye MessagesAnnotation import kar rahe hain
import { StateGraph, MessagesAnnotation } from "@langchain/langgraph";

// Agent node: ye state se saare messages leta hai, Gemini ko bhejta hai, aur AI ka jawab wapas state mein add karta hai
const agentNode = async (state) => {
  // Ab tak ke saare messages (user, AI, aur tool outputs) LLM ko dekar response mangwa rahe hain
  const result = await geminillm.invoke(state.messages);

  // LLM ka naya message array mein return kar rahe hain (MessagesAnnotation ise purane messages ke saath jod dega)
  return {
    messages: [result],
  };
};

// ToolNode bana rahe hain jo zaroorat padne par allTools mein se sahi tool ko call karke uska output nikalega
const toolNode = new ToolNode(allTools);

// Decision function: ye check karta hai ki AI ke jawab ke baad tool chalana hai ya yahin ruk jana hai
const shouldContinue = (state) => {
  // state.messages array se sabse aakhiri (latest) message nikaal rahe hain
  const lastMessage = state.messages[state.messages.length - 1];

  // Check kar rahe hain ki kya AI ne koi tool call request ki hai (?. isliye taaki undefined hone par crash na ho)
  if (lastMessage?.tool_calls?.length > 0) {
    // Agar tool_calls maujood hain, toh graph ko 'tools_node' par bhej do
    return "tools_node";
  }
  // Agar koi tool call nahi hai, iska matlab AI ne seedha final jawab de diya hai
  else {
    // Graph ka execution yahin khatam kar do
    return "__end__";
  }
};

// StateGraph create karke usmein saare nodes aur connections (edges) jod rahe hain
const graph = new StateGraph(MessagesAnnotation)
  // "agent_node" naam se agentNode function ko graph mein register kar rahe hain
  .addNode("agent_node", agentNode)
  // "tools_node" naam se toolNode ko graph mein register kar rahe hain
  .addNode("tools_node", toolNode)
  // Graph start hote hi sabse pehle "agent_node" par jaane ka rasta set kar rahe hain
  .addEdge("__start__", "agent_node")
  // "agent_node" ke baad shouldContinue decide karega ki "tools_node" par jaana hai ya "__end__" par
  .addConditionalEdges("agent_node", shouldContinue)
  // Tool chalne ke baad uska result wapas "agent_node" ko bhej rahe hain taaki AI final answer bana sake
  .addEdge("tools_node", "agent_node")
  // Poora graph compile karke ready-to-use (invoke karne layak) bana rahe hain
  .compile();

// Compiled graph ko export kar rahe hain taaki controller mein use kar sakein
export default graph;
