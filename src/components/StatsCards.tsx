'use client';

import { DollarSign, Target, TrendingUp } from 'lucide-react';

/**
 * Визначаємо інтерфейс для вхідних даних, 
 * щоб уникнути помилок типізації ESLint та TypeScript.
 */
interface StatsData {
  totalSpend: number;
  totalConversions: number;
  avgCpa: number;
}

export default function StatsCards({ stats }: { stats: StatsData }) {
  // Формуємо масив карток на основі отриманих пропсів
  const cards = [
    { 
      name: 'Total Spend', 
      value: `$${stats.totalSpend.toLocaleString()}`, 
      icon: DollarSign, 
      color: 'text-violet-400' 
    },
    { 
      name: 'Total Conversions', 
      value: stats.totalConversions.toLocaleString(), 
      icon: Target, 
      color: 'text-emerald-400' 
    },
    { 
      name: 'Average CPA', 
      value: `$${stats.avgCpa.toFixed(2)}`, 
      icon: TrendingUp, 
      color: 'text-blue-400' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card) => (
        <div 
          key={card.name} 
          className="p-4 bg-slate-900 border border-slate-800 rounded-2xl transition-all hover:bg-slate-800/50"
        >
          <div className="flex items-center justify-between mb-2">
            <card.icon className={`w-5 h-5 ${card.color}`} />
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              Live Metrics
            </span>
          </div>
          <p className="text-2xl font-bold text-white leading-none">
            {card.value}
          </p>
          <p className="text-xs text-slate-500 mt-2 font-medium">
            {card.name}
          </p>
        </div>
      ))}
    </div>
  );
}