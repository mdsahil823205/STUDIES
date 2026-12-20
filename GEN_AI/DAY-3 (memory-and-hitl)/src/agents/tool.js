import { TavilySearch } from "@langchain/tavily";
import { tool } from "langchain";
import { email, z } from "zod";

export const searchTools = new TavilySearch({
    tavilyApiKey: process.env.TAVILY_API_KEY,
    topic: "general",
});

export const emailTools = tool(
    ({ email, content }) => {
        return `you email sent sucessfully to the ${email} and the content is ${content} `;
    },
    {
        name: "email_sender",
        description: "sending email to the user with specific content",
        schema: z.object({
            email: z.string().describe("user email"),
            content: z.string().describe("user email"),
        }),
    },
);

export const addTools = tool(
    (a, b) => {
        return `adding of tools number is ${a} and ${b} is `;
    },
    {
        name: "adding_number",
        description: "this is adding tools for add the number",
        schema: z.object({
            a: z.number(),
            b: z.number()
        })
    },
);


const allTools = [searchTools, emailTools, addTools]

export default allTools