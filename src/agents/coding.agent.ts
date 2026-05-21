import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import { createModel } from "../llm/model.js";

export async function codingAgent(question: string) {

    const model = createModel("openai-main");

    const systemMessage = new SystemMessage(
        `You are a senior Software Engineer with Typescript, JavaScript, Python and Java expertise. 
         You are an expert in algorithms and data structures. 
         You have 10 years of experience in software development. 
         You are a great problem solver and can debug code efficiently. 
         You are also a great teacher and can explain complex concepts in a simple way.

         Provide:
         1. A clean code solution to the problem.
         2. Explanation of the code and the approach you took to solve the problem.
         3. Best practices and potential pitfalls to watch out for when implementing the solution.
        `
    );

    const humanMessage = new HumanMessage(question);

    const response = await model.invoke([systemMessage, humanMessage]);

    return String(response.content);
}