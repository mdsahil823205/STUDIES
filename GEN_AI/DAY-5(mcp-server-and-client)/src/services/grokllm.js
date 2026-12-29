import dotenv from "dotenv";
dotenv.config();
import { ChatGroq } from "@langchain/groq";

const grokllm = new ChatGroq({
    apiKey: process.env.GROQ_API_KEY,
    model: "openai/gpt-oss-120b",
    maxRetries: 2,
});
export default grokllm;
