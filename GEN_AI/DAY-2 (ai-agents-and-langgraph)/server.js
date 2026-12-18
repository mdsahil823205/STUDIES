import "dotenv/config";

import express from "express";
import { agentController } from "./src/controller/agent.contoller.js";
import { langGraphController } from "./src/controller/langgraphAgent.controller.js";
import { practiceController } from "./src/controller/practice.controller.js";


const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello");
});

app.post("/ai", agentController);
app.post("/langAi", langGraphController);
app.post("/practice", practiceController);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on port no ${port}`);
});