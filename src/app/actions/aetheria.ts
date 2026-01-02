'use server';

import { generateObject } from 'ai';
import { openrouter } from '@/lib/ai';
import { z } from 'zod';

const artSchema = z.object({
  baseColor: z.string(),
  emissiveColor: z.string(),
  geometry: z.enum(['sphere', 'torus', 'knot', 'blob']),
  scale: z.array(z.number()).length(3),
  roughness: z.number(),
  distort: z.number(),
  speed: z.number(),
  interpretation: z.string()
});

// Додаємо тип для повідомлення
export async function generateSubconsciousArt(messages: { role: 'user' | 'assistant', content: string }[]) {
  const { object } = await generateObject({
    model: openrouter('openai/gpt-4o'),
    schema: artSchema,
    system: `Ти — Провідник. Тобі надано історію діалогу. 
      Ти маєш змінювати параметри мистецтва, базуючись на нових побажаннях користувача, 
      але зберігаючи загальну лінію образу, якщо користувач не попросить про радикальні зміни.`,
    messages: messages, // Передаємо всю історію
  });

  return object;
}