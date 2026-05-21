import { ChatOpenAI } from "@langchain/openai";

export function createModel(modelName?: string) {
    const provider = process.env.LLM_PROVIDER || "ollama";

    if (provider === "litellm") {
        return new ChatOpenAI({
            model: modelName || process.env.LITELM_MODEL || "qwen-local",
            temperature: 0.2,
            apiKey: process.env.LITELLM_API_KEY || "sk-training",
            configuration: {
                baseURL: process.env.LITELLM_BASE_URL || "http://localhost:4000/v1",
            },
        });
    }

    // if (provider === "openai") {
    //     return new ChatOpenAI({
    //         model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
    //         temperature: 0.2,
    //         apiKey: process.env.OPENAI_API_KEY,
    //     });
    // }

    return new ChatOpenAI({
        model: process.env.OLLAMA_MODEL || "qwen3:8b",
        temperature: 0.2,
        apiKey: "ollama",
        configuration: {
            baseURL: process.env.OLLAMA_BASE_URL || "http://localhost:11434/v1",
        },
    });
}