import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
    name: "calculator",
    version: "1.0.0",
});

server.registerTool(
    "add_numbers",
    {
        description: "Use this tool to add two numbers",
        inputSchema: {
            a: z.number().describe("First number"),
            b: z.number().describe("Second number"),
        },
    },
    // Handler 3rd argument mein bahar hoga
    async ({ a, b }) => {
        return {
            content: [
                {
                    type: "text",
                    text: String(a + b),
                },
            ],
        };
    }
);

const transport = new StdioServerTransport();
await server.connect(transport);
console.error("MCP server is running");