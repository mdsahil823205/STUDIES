import "dotenv/config";
import express from "express";
import config from "./src/configs/config.js";
import dbConnect from "./src/configs/dbConnect.js";
import authRouter from "./src/features/authentication/routes/auth.route.js";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import cors from "cors"
import AgentRouter from "./src/features/agents/routes/agent.route.js";
const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}))
app.use(morgan("dev"))
app.get("/health", (req, res) => {
  res.send("all is well");
});

const port = config.PORT_SECRET || 3000;

//auth routes
app.use("/api/auth", authRouter);
//agent routes
app.use("/api/agents", AgentRouter);

dbConnect();
app.listen(port, () => {
  console.log(`server is running on  port number : ${port}`);
});
