# 🛡️ MarketFinance AI Oracle

Інтелектуальна система аналізу маркетингових бюджетів на основі лінійно-функціональної структури штучного інтелекту.

## 🤖 Архітектура та роль файлів

Проект побудований на взаємодії трьох агентів (Multi-Agent System), де кожен файл виконує свою специфічну роль:

### ⚙️ Ядро та Логіка

- **`src/lib/ai.ts`**: Конфігурація клієнта OpenRouter. Встановлює базові параметри зв'язку та ідентифікацію додатка.
- **`src/app/actions/oracle.ts`**: "Серце" системи. Тут прописаний Server Action, який координує роботу трьох моделей:
  1.  **Штаб (GPT-4o-mini)**: Валідує CSV та створює JSON-Snapshot.
  2.  **Аналітик (Gemini 1.5 Pro)**: Генерує стратегію у реальному часі.
  3.  **Senior QA (GPT-4o)**: Проводить фінальний математичний аудит.

### 📊 Візуалізація та UI

- **`src/components/StatsCards.tsx`**: Відображає головні бізнес-метрики (Spend, Conversions, CPA).
- **`src/components/MarketingChart.tsx`**: Побудований на Recharts, візуалізує тренди витрат та результативності.
- **`src/components/AnomalyList.tsx`**: Виводить критичні відхилення, знайдені "Штабом".
- **`src/components/QABadge.tsx`**: Відображає офіційний вердикт від QA-моделі (o1/GPT-4o).

## 🛠 Технологічний стек

- **Framework**: Next.js 14 (App Router)
- **AI SDK**: Vercel AI SDK + OpenRouter
- **Validation**: Zod (сувора типізація даних)
- **Styling**: Tailwind CSS + Lucide Icons

## 🚀 Швидкий старт

1.  Встановіть залежності: `npm install`
2.  Налаштуйте `.env.local` з вашим `OPENROUTER_API_KEY`.
3.  Запустіть сервер: `npm run dev`
