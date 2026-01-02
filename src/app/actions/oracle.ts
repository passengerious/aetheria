'use server';

import { generateObject, streamText, generateText } from 'ai';
import { openrouter } from '@/lib/ai';
import { z } from 'zod';
import { createStreamableValue } from '@ai-sdk/rsc';

export async function runOracleStrategy(csvContent: string) {
  // 1. ШТАБ (GPT-4o-mini) — Швидкий, дешевий, ідеальний для JSON
  const { object: snapshot } = await generateObject({
    model: openrouter('openai/gpt-4o-mini'),
    schema: z.object({
      summary: z.string(),
      anomalies: z.array(z.string()),
      recommendationsForAnalyst: z.string(),
      totalStats: z.object({
        totalSpend: z.number(),
        totalConversions: z.number(),
        avgCpa: z.number(),
      }),
      chartData: z.array(z.object({
        date: z.string(),
        spend: z.number(),
        conversions: z.number()
      }))
    }),
    system: "Ти — Керівник Штабу. Проаналізуй CSV та витягни метрики.",
    prompt: `Дані: ${csvContent}`,
  });

  const stream = createStreamableValue('');
  let fullStrategyText = "";

  // 2. АНАЛІТИК (Gemini 1.5 Pro) — Найкраща модель для довгих стратегій
  const strategyPromise = (async () => {
    const { textStream } = await streamText({
      model: openrouter('google/gemini-pro-1.5'), // Платна версія без лімітів
      system: `Ти Senior Маркетолог. План: ${snapshot.recommendationsForAnalyst}`,
      prompt: `Створи стратегію на основі: ${csvContent}`,
    });

    for await (const delta of textStream) {
      fullStrategyText += delta;
      stream.update(delta);
    }

    stream.done();
    return fullStrategyText;
  })();

  // 3. SENIOR QA (GPT-4o) — Найвищий рівень логічної перевірки
  const auditPromise = strategyPromise.then(async (finalText) => {
    const { text: auditNotes } = await generateText({
      model: openrouter('openai/gpt-4o'), 
      prompt: `Проведи фінансовий аудит. Дані: ${csvContent}. Стратегія: ${finalText}. Перевір CPA/ROI. Один вердикт.`,
    });

    return {
      passed: !auditNotes.toLowerCase().includes("помилк"),
      notes: auditNotes,
    };
  });

  return {
    snapshot,
    strategyStream: stream.value,
    audit: await auditPromise,
  };
}