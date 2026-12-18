import { TavilySearch } from "@langchain/tavily";
import { tool } from "langchain";
import { z } from "zod";
const emailTools = tool(
    (email, content) => {
        return `email sucessfully to ${email} the content is ${content}`;
    },
    {
        name: "email_tools",
        description: "you are email sender to send a email with specific content",
        schema: z.object({
            email: z.string().describe("email"),
            content: z.string().describe("contents"),
        }),
    },
);
const searchTools = new TavilySearch({
    apiKey: process.env.TAVILY_API_KEY,
    maxResults: 5,
    topic: "general",
});
const allTools = [emailTools, searchTools];


export default allTools;
