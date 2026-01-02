import { createOpenAI } from '@ai-sdk/openai';

export const openrouter = createOpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: process.env.OPENROUTER_API_KEY,
  // Додаємо кастомні хедери для OpenRouter (гарний тон)
  headers: {
    'HTTP-Referer': 'https://market-finance-oracle.vercel.app', // Твій майбутній URL
    'X-Title': 'MarketFinance AI Oracle',
  },
});