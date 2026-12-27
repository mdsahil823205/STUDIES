import llm from "../service/grokllm.js";
import vectorStore, { client } from "../service/vectordb.js";
const ragController = async (req, res) => {
    try {
        const prompt = req.body?.prompt || req.query?.prompt;
        if (!prompt || !prompt.trim()) {
            res.status(400).json({
                success: false,
                message: "Please provide a prompt",
            });
            return;
        }
        await client.connect()
        const result = await vectorStore.similaritySearch(prompt, 4);
        console.log(result.length)
        const context = result.map((r) => r.pageContent).join("\n\n");
        const aiResponse = await llm.invoke([
            {
                role: "system",
                content: "You are a helpful RAG assistant. Answer strictly using the provided context. If the answer is not in the context, say you don't know.",
            },
            {
                role: "user",
                content: `Context:\n${context}\n\nQuestion: ${prompt}`,
            },
        ]);
        res.status(200).json({
            success: true,
            message: "Data Fetched",
            data: aiResponse.content,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: err.message
        })
    }
};
export default ragController;
