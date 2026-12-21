import { interrupt, StateGraph, StateSchema } from "@langchain/langgraph";
import { z } from "zod";
import { inbuiltCheckpointer } from "./memory.js";
import { geminillm } from "./llm.js";

const checkpointer = inbuiltCheckpointer;

const customState = new StateSchema({
    prompt: z.string(),
    approval_require: z.boolean().default(false),
    ai_response: z.string().default(""),
    approved: z.boolean().default(false),
    response: z.string().default(""),
});

const agentNode = async (state) => {
    const result = await geminillm.invoke([
        {
            role: "system",
            content: `You are a helpful assistant.
If the user is greeting or asking a normal question, respond normally and set "approval_require": false.
If the request requires a sensitive action (like sending an email, searching the internet, real-time information, making a payment, or deleting a file), set "approval_require": true.
Return ONLY valid JSON in this exact format:
{ "response": "your message", "approval_require": true/false }`,
        },
        { role: "user", content: state.prompt },
    ]);

    // Markdown code fences (```json ... ```) hata kar safely JSON parse karein
    const rawText = String(result.content)
        .replace(/```json\s*/gi, "")
        .replace(/```\s*/g, "")
        .trim();

    const parsed = JSON.parse(rawText);

    return {
        ai_response: parsed.response,
        approval_require: parsed.approval_require,
    };
};

const approvalNode = async (state) => {
    const answer = interrupt({
        message: "Do you approve this action?",
        prompt: state.prompt,
        ai_response: state.ai_response,
    });

    const normalized = String(answer).trim().toLowerCase();
    return { approved: normalized === "yes" };
};

const actionNode = async (state) => {
    if (state.approved) {
        return {
            response: `Action approved and executed successfully.`,
        };
    }
    return {
        response: "Action rejected by human.",
    };
};

const shouldContinue = (state) => {
    if (state.approval_require) {
        return "approval_node";
    }
    return "__end__";
};

const graph = new StateGraph(customState)
    .addNode("agent_node", agentNode)
    .addNode("approval_node", approvalNode)
    .addNode("action_node", actionNode)
    .addEdge("__start__", "agent_node")
    .addConditionalEdges("agent_node", shouldContinue)
    .addEdge("approval_node", "action_node")
    .addEdge("action_node", "__end__")
    .compile({ checkpointer });

export default graph;