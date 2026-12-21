import "dotenv/config";
import express from "express";
import { agentContoller } from "./src/controller/agent.controller.js";
import { humanInteruptController, resumeController } from "./src/controller/HumInterupt.controller.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello");
});

app.post("/aiAgent", agentContoller)
app.post("/chat", humanInteruptController)
app.post("/chat/resume", resumeController)

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on port no ${port}`);
});