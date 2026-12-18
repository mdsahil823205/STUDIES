import dotenv from "dotenv"
dotenv.config()

import express from "express";
import langchaincontroller from "./app/controller/langchain.controller.js";
const app = express()

app.post("/langchain", langchaincontroller)


app.listen(3000, () => {
    console.log("server is running")
})


export default app