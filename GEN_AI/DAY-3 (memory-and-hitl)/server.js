import "dotenv/config";
import express from "express";
import { agentContoller } from "./src/controller/agent.controller.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("hello");
});

app.post("/aiAgent", agentContoller)
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`server is running on port no ${port}`);
});