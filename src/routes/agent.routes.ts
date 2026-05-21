import { Router } from "express";
import { z } from "zod";

import { runMultiAgent } from "../workflows/multi-agent.workflow.js";
import { getMemory } from "../memory/shared-memory.js";
import { detectPromptInjection } from "../middleware/prompt-security.middleware.js";
import { logEvent, LogLevel } from "../utils/logger.js";

export const agentRouter = Router();

const schema = z.object({
    question: z.string().min(1, "Question cannot be empty."),
});

agentRouter.post("/", async (req, res) => {
    try {
        const { question } = schema.parse(req.body);

        logEvent("info", "agent_request_received", { question });

        const securityCheck = detectPromptInjection(question);

        if (securityCheck.detected) {
            logEvent("error", "prompt_injection_detected", { securityCheck });
            return res.status(400).json({
                error: "Potential prompt injection detected.",
                pattern: securityCheck.matchedPattern,
            });
        }

        const start = Date.now();
        const result = await runMultiAgent(question);
        const latencyMs = Date.now() - start;

        logEvent("info", "agent_request_completed", { route: result.route });
        res.json({
            question: question,
            route: result.route,
            answer: result.answer,
            latensy: latencyMs
        })
    } catch (error) {
        logEvent("error", "agent_request_failed", { error: error instanceof Error ? error.message : String(error) });
        console.error("Error processing request:", error);
        res.status(400).json({ error: "An error occurred while processing the request." });
    }
});

agentRouter.get("/memory", (req, res) => {
    res.json({
        memory: getMemory(),
    });
});