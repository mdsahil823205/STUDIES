import { ChatGoogle } from "@langchain/google"
import allTools from "./tool.js"
export const geminillm = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-2.5-flash",
}).bindTools(allTools)

