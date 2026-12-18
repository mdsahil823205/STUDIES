import dotenv from "dotenv";
dotenv.config();

/// ====================== using langchain=============================================
import { ChatGoogle } from "@langchain/google";
import { TavilySearch } from "@langchain/tavily";
import { createAgent, tool } from "langchain";
import { ChatGroq } from "@langchain/groq";
import { email, z } from "zod";

// using llm model
const geminillm = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-2.5-flash",
});

const groqllm = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
});

// built in tools
const searchTools = new TavilySearch({
    apiKey: process.env.TAVILY_API_KEY,
    maxResults: 5,
    topic: "general",
});
// making custom tools using langchain
const customTools = tool(
    (a, b) => {
        return `addition of ${a} and ${b} is ${a + b}`;
    },
    {
        name: "addition_tools",
        description: "use this tools for addition",
        schema: z.object({
            a: z.number(),
            b: z.number(),
        }),
    },
);
const customEmailTools = tool((email, content) => {
    return ` scuccesfully send ${email} with content contents ${content}`;
}, {
    name: "sent_email_tools",
    description: "you are a send email tool",
    schema: z.object({
        email: z.string().describe("email sender"),
        content: z.string().describe("content sender"),
    })
});

export const agentController = async (req, res) => {
    const { prompt } = req.body;

    const aiAgent = createAgent({
        model: geminillm,
        tools: [searchTools, customTools, customEmailTools],
    });
    const result = await aiAgent.invoke({
        messages: [{ role: "human", content: prompt }],
    });
    const finalResult = result.messages[result.messages.length - 1];

    res.json({ status: "sucess", Aimessage: finalResult.content });
};

///===================================== using langchain ================================================
