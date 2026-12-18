import { ChatGroq } from "@langchain/groq";

const langchaincontroller = async (req, res) => {
    try {
        const { userinput } = req.query;

        if (!userinput) {
            return res.status(400).json({ error: "userinput query is required" });
        }

        const agent = new ChatGroq({
            apiKey: process.env.GROQ_API_KEY,
            model: "openai/gpt-oss-120b",
            temperature: 0.2,
            maxTokens: 500,
        });

        const stream = await agent.stream(userinput);

        for await (const chunk of stream) {
            const content = chunk.content;
            if (content) {
                process.stdout.write(content); // Terminal mein clean ek line mein print karega
                res.write(content); // Client/Browser ko real-time bhejega
            }
        }

        res.end(); // Stream complete hone par response close karein
    } catch (error) {
        console.error("Groq Error:", error);
        res.end();  //Stream error hone par response close karein
    }
};

export default langchaincontroller;