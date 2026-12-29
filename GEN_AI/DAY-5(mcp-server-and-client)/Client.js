import dotenv from "dotenv";
dotenv.config();
import express from "express";
import grokllm from "./src/services/grokllm.js";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

const client = new Client({
    name: "clientmcp",
    version: "1.0.0",
});

// Top-level par rakha taaki /mcp route ise access kar sake
let modelWithTools;

app.post("/mcp", async (req, res) => {
    try {
        const prompt = req.body?.prompt || req.query?.prompt;
        if (!prompt) {
            return res.status(400).json({ error: "Prompt required hai" });
        }

        const messages = [
            {
                role: "system",
                content: "You are a helpful assistant and your name is Jarvis.",
            },
            { role: "human", content: prompt },
        ];

        // 1. Pehla LLM call (decides: direct answer ya tool call)
        const response = await modelWithTools.invoke(messages);

        // 2. Agar LLM ne koi tool call kiya hai, toh use MCP server par run karo
        if (response.tool_calls?.length > 0) {
            messages.push(response);

            for (const toolCall of response.tool_calls) {
                const toolResult = await client.callTool({
                    name: toolCall.name,
                    arguments: toolCall.args,
                });

                const resultText = toolResult.content
                    .map((c) => c.text)
                    .join("\n");

                messages.push({
                    role: "tool",
                    tool_call_id: toolCall.id,
                    content: resultText,
                });
            }

            // 3. Tool result ke saath final answer lena
            const finalResponse = await modelWithTools.invoke(messages);
            return res.json({ answer: finalResponse.content });
        }

        res.json({ answer: response.content });
    } catch (err) {
        console.error("MCP Route Error:", err.message);
        res.status(500).json({ error: err.message });
    }
});

async function start() {
    try {
        const clientTransport = new StdioClientTransport({
            command: process.execPath,
            args: ["./server.js"],
        });

        await client.connect(clientTransport);

        // Object se tools array destructure karna zaroori hai
        const { tools } = await client.listTools();
        const formattedTools = tools.map((t) => ({
            type: "function",
            function: {
                name: t.name,
                description: t.description,
                parameters: t.inputSchema,
            },
        }));

        modelWithTools = grokllm.bindTools(formattedTools);
        console.log("all tools->", tools);

        app.listen(port, () => {
            console.log(`client is running on port number ${port}`);
        });
    } catch (err) {
        console.error("Startup Error:", err.message);
    }
}

start();