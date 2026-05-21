import fs from 'fs';
import csv from 'csv-parser';

import { HumanMessage, SystemMessage } from '@langchain/core/messages';
import { createModel } from '../llm/model.js';

async function loadCsv() {
    return new Promise((resolve, reject) => {
        const results: any[] = [];

        fs.createReadStream('data/sales.csv')
            .pipe(csv())
            .on('data', (data) => results.push(data))
            .on('end', () => resolve(results))
            .on('error', (err) => reject(err));

    });
}

export async function dataAgent(question: string) {

    const rows = await loadCsv();

    const model = createModel("openai-main");

    const systemMessage = new SystemMessage(
        `You are a data analyst with expertise in sales data analysis.
         You have 5 years of experience in analyzing sales data and providing insights.
         You are a great problem solver and can provide actionable insights based on the data.

         Provide:
         1. A summary of the sales data, including total sales, average sales, and any trends you can identify.
         2. Insights and recommendations based on the sales data that can help improve sales performance.
         3. Recommendations for any additional data that would be helpful to further analyze the sales performance.
        `
    );

    const humanMessage = new HumanMessage(`
        Question: ${question}
        Dataset: ${JSON.stringify(rows, null, 2)}
    `);

    const response = await model.invoke([systemMessage, humanMessage]);

    return String(response.content);
}