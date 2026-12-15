import dotenv from "dotenv";
dotenv.config();
import express from "express";
import geminiController, { geminiStreamContoller } from "./controller/gemini.controller.js";
import groqContoller from "./controller/groq.controller.js";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("server is running");
});

app.post("/ai", geminiController);
app.post("/geministream", geminiStreamContoller);
app.post("/groqai", groqContoller);

app.listen(3000, () => {
    console.log("server is running on port number 3000");
});
