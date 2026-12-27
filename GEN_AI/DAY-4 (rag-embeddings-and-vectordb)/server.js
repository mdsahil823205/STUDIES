import dotenv from "dotenv"
dotenv.config()
import express from "express"
import uploadFile from "./src/config/uploadFile.js"
import ragController from "./src/controller/rag.controller.js"
import { client } from "./src/service/vectordb.js"
const app = express()
app.use(express.json())
// uploadFile()
app.post("/llm", ragController)

client.connect().then(async () => {
    console.log("MongoDB connected!");

    app.listen(3000, () => {
        console.log(`Server running on http://localhost:${3000}`);
    });
});
