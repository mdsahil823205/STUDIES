import graph from "../Human_In_The_Loop/graph.js";
import { Command } from "@langchain/langgraph";
import { randomUUID } from "node:crypto";

export const humanInteruptController = async (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                status: "error",
                message: "prompt is required",
            });
        }

        const threadId = randomUUID();

        const result = await graph.invoke(
            { prompt },
            { configurable: { thread_id: threadId } }
        );

        // Agar graph approval_node par pause hua hai (HITL)
        if (result.__interrupt__?.length > 0) {
            return res.status(200).json({
                status: "interrupted",
                threadId,
                interrupt: result.__interrupt__[0].value,
            });
        }

        // Normal jawab (approval ki zaroorat nahi thi)
        return res.status(200).json({
            status: "completed",
            threadId,
            result: result.response || result.ai_response,
        });
    } catch (err) {
        console.error("HITL Controller Error:", err);
        return res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};

export const resumeController = async (req, res) => {
    try {
        const { threadId, answer } = req.body;

        if (!threadId || answer === undefined) {
            return res.status(400).json({
                status: "error",
                message: "threadId and answer ('yes' or 'no') are required",
            });
        }

        // Paused graph ko same threadId aur user ke answer ke saath resume karein
        const result = await graph.invoke(
            new Command({ resume: answer }),
            { configurable: { thread_id: threadId } }
        );

        return res.status(200).json({
            status: "completed",
            threadId,
            approved: result.approved,
            result: result.response || result.ai_response,
        });
    } catch (err) {
        console.error("Resume Controller Error:", err);
        return res.status(500).json({
            status: "error",
            message: err.message,
        });
    }
};

