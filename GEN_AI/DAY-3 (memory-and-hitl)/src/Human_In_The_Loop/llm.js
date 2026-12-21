import { ChatGoogle } from "@langchain/google"
import { ChatGroq } from "@langchain/groq"

export const geminillm = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-2.5-flash",
})



export const groqllm = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
})