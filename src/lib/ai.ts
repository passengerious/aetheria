import { createOpenRouter } from '@openrouter/ai-sdk-provider';

export const openrouter = createOpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
  // Додаємо хедери сюди, щоб вони автоматично йшли з кожним запитом
  headers: {
    'HTTP-Referer': 'https://aetheria-museum.app',
    'X-Title': 'Aetheria: Subconscious Art Museum',
  },
});