import express from "express";
import authMiddleware from "../../authentication/middleware/auth.middleware.js";
import createAgent from "../controller/createAgent.controller.js";
import getAllAgent from "../controller/getAllAgent.controller.js";
import getSingleAgentById from "../controller/getSingleAgentById.controller.js";
import deleteAllAgent from "../controller/deleteAllAgent.controller.js";
import deleteSingleAgent from "../controller/deleteSingleAgent.controller.js";
import updateAgent from "../controller/updateAgent.controller.js";
const AgentRouter = express.Router();

// Protect all agent routes
AgentRouter.use(authMiddleware);

AgentRouter.post("/create", createAgent);
AgentRouter.get("/", getAllAgent);
AgentRouter.get("/:id", getSingleAgentById);
AgentRouter.delete("/delete", deleteAllAgent);
AgentRouter.delete("/delete/:id", deleteSingleAgent);
AgentRouter.patch("/update/:id", updateAgent);

export default AgentRouter;