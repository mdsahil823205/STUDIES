import { ChatGoogle } from "@langchain/google";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { MessagesAnnotation, StateGraph } from "@langchain/langgraph";
import { fi } from "zod/locales";

const additionTool = tool(
  async ({ a, b }) => {
    return `The addition of ${a} and ${b} is ${a + b}`;
  },
  {
    name: "addition_tool",
    description: "Adds two numbers together",
    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  }
);

const multiplyTool = tool(
  async ({ a, b }) => {
    return `The multiplication of ${a} and ${b} is ${a * b}`;
  },
  {
    name: "multiply_tool",
    description: "Multiplies two numbers together",
    schema: z.object({
      a: z.number().describe("First number"),
      b: z.number().describe("Second number"),
    }),
  }
);

const allTools = [additionTool, multiplyTool];

const llm = new ChatGoogle({
  apiKey: process.env.GOOGLE_API_KEY,
  model: "gemini-2.5-flash",
  temperature: 0.5,
  maxRetries: 2,
}).bindTools(allTools);

const toolNode = new ToolNode(allTools);

const agent = async (state) => {
  const result = await llm.invoke(state.messages);
  return {
    messages: [result],
  };
};

const shouldContinue = (state) => {
  console.log(state);
  const lastMessage = state.messages[state.messages.length - 1];
  if (lastMessage?.tool_calls?.length > 0) {
    return "tool_node";
  }
  return "__end__";
};

// Create graph
const graph = new StateGraph(MessagesAnnotation)
  .addNode("agent_node", agent)
  .addNode("tool_node", toolNode)
  .addEdge("__start__", "agent_node")
  .addConditionalEdges("agent_node", shouldContinue)
  .addEdge("tool_node", "agent_node") // Tool result wapas LLM ko bhejne ke liye
  .compile();

export const langGraphController = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "prompt is required" });
    }

    const result = await graph.invoke({
      messages: [{ role: "human", content: prompt }],
    });

    const finalMessage = result.messages[result.messages.length - 1];

    return res.status(200).json({
      message: "success",
      answer: finalMessage?.content ?? "",
    });
  } catch (err) {
    console.error("LangGraph Error:", err);
    return res.status(500).json({
      message: "error",
      error: err.message,
    });
  }
};