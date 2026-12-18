import { ChatGoogle } from "@langchain/google"

const llm = new ChatGoogle({
    apiKey: process.env.GOOGLE_API_KEY,
    model: "gemini-2.5-flash",
    temperature: 0.5,
    maxRetries: 2,
})

export const langGraphContoller = async (req, res) => {
    try {
        const { prompt } = req.query
        const result = await llm.invoke(
            [
                { role: "system", content: "you are a jarvis and always give a accurate answer and a reply in less words as possible" },
                { role: "human", content: prompt }
            ]
        )
        res.status(201).json({
            message: "sucessfully",
            result: result.text
        })
    } catch (err) {
        res.status(401).json({
            err
        })
    }
}