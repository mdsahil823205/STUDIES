import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_KEY,
});
// using gemini reponse model 
const geminiController = async (req, res) => {
    try {
        const { userinput } = req.query;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash", // Always Replace with your valid model name
            contents: userinput,
        });
        return res.status(200).json({
            success: true,
            reply: response.text,
        });
    } catch (error) {
        console.error("Gemini API Error:", error);
        return res.status(500).json({
            success: false,
            message: "Failed to generate response",
        });
    }
};


// using gemini stream model 
export const geminiStreamContoller = async (req, res) => {
    try {
        const { userinput } = req.body;
        const response = await ai.interactions.create({
            model: "gemini-2.5-flash",
            input: userinput,
            stream: true,
        });

        for await (const chunks of response) {
            if (chunks.delta?.text) {
                console.log(chunks.delta.text)
                res.write(chunks.delta.text);
            }
        }

        res.end(); // 👈 Loop khatam hone ke baad stream close karna zaroori hai
    } catch (err) {
        console.error("Stream Error:", err);
        if (!res.headersSent) {
            res.status(500).json({ success: false, message: err.message });
        } else {
            res.end();
        }
    }
};
export default geminiController;
