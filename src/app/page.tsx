'use client';

import { useState } from 'react';
import { readStreamableValue } from '@ai-sdk/rsc';
import { runOracleStrategy } from '@/app/actions/oracle';
import MarketingChart from '@/components/MarketingChart';
import StatsCards from '@/components/StatsCards';
import AnomalyList from '@/components/AnomalyList';
import QABadge from '@/components/QABadge';

/**
 * Описуємо структуру Snapshot для відповідності Zod-схемі з oracle.ts
 */
interface SnapshotData {
  summary: string;
  anomalies: string[];
  totalStats: {
    totalSpend: number;
    totalConversions: number;
    avgCpa: number;
  };
  chartData: Array<{
    date: string;
    spend: number;
    conversions: number;
  }>;
}

/**
 * Описуємо структуру аудиту від OpenAI o1
 */
interface AuditData {
  passed: boolean;
  notes: string;
}

export default function OraclePage() {
  const [strategy, setStrategy] = useState<string>('');
  const [snapshot, setSnapshot] = useState<SnapshotData | null>(null);
  const [audit, setAudit] = useState<AuditData | null>(null);
  const [status, setStatus] = useState<string>('Завантажте CSV для початку');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setStrategy('');
    setSnapshot(null);
    setAudit(null);

    const content = await file.text();
    setStatus('Штаб готує аналіз...');

    try {
      // Викликаємо Server Action
      const result = await runOracleStrategy(content);
      
      // Snapshot з'являється миттєво
      setSnapshot(result.snapshot);
      setStatus('Аналітик Gemini генерує стратегію...');

      // Читаємо стрім тексту
      let fullText = '';
      for await (const delta of readStreamableValue(result.strategyStream)) {
        fullText += delta ?? '';
        setStrategy(fullText);
      }

      // Після завершення стріму відображаємо аудит від o1
      setAudit(result.audit);
      setStatus('Готово! Аналіз завершено.');
    } catch (error) {
      console.error('Oracle Error:', error);
      setStatus('Помилка під час обробки даних.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-4 md:p-12 max-w-7xl mx-auto space-y-8 bg-slate-950 min-h-screen text-white">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-emerald-400">
            MARKET ORACLE
          </h1>
          <p className="text-slate-500 text-sm mt-1 uppercase tracking-widest font-bold">
            Multi-Agent Analysis System
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <label className="relative flex items-center justify-center px-8 py-4 bg-violet-600 hover:bg-violet-500 rounded-2xl font-bold cursor-pointer transition-all active:scale-95 shadow-2xl shadow-violet-500/20 group">
            <span className="text-sm tracking-widest">UPLOAD REPORT</span>
            <input type="file" onChange={handleFile} className="hidden" accept=".csv" />
          </label>
        </div>
      </div>

      {/* Status Bar */}
      <div className="flex items-center gap-3 text-xs font-mono bg-slate-900/50 w-fit px-4 py-2 rounded-full border border-slate-800">
        <span className={`h-2 w-2 rounded-full ${isProcessing ? 'bg-yellow-500 animate-pulse' : 'bg-emerald-500'}`} />
        <span className="text-slate-400 uppercase tracking-widest">{status}</span>
      </div>

      {snapshot && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          
          {/* 1. Метрики від Штабу */}
          <StatsCards stats={snapshot.totalStats} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Visualization & Anomalies */}
            <div className="lg:col-span-2 space-y-8">
              <MarketingChart data={snapshot.chartData} />
              
              {/* 2. Критичні точки */}
              <AnomalyList anomalies={snapshot.anomalies} />
            </div>

            {/* Right Column: Strategy & Audit */}
            <div className="space-y-6">
              <div className="p-8 bg-slate-900 rounded-[2rem] border border-slate-800 shadow-2xl relative overflow-hidden h-fit">
                {/* Decorative background icon */}
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] pointer-events-none">
                  <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                  </svg>
                </div>
                
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                   <span className="flex h-6 w-1 bg-emerald-400 rounded-full"></span>
                   Executive Summary
                </h2>
                
                <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed text-sm whitespace-pre-wrap font-medium">
                  {strategy || (isProcessing && (
                    <div className="flex flex-col gap-2 animate-pulse">
                      <div className="h-4 bg-slate-800 rounded w-full"></div>
                      <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                      <div className="h-4 bg-slate-800 rounded w-4/6"></div>
                    </div>
                  ))}
                </div>

                {/* 3. Фінальний вердикт o1 */}
                {audit && <QABadge audit={audit} />}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}