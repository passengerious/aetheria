'use client';
import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';

export default function SubconsciousInput({ onGenerate, loading }: { onGenerate: (text: string) => void, loading: boolean }) {
  const [text, setText] = useState('');

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <div className="relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Опишіть ваш стан, образ або відчуття..."
          className="w-full h-32 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all resize-none"
        />
        <button
          onClick={() => onGenerate(text)}
          disabled={loading || !text}
          className="absolute bottom-4 right-4 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-800 text-white p-3 rounded-xl transition-all shadow-lg shadow-violet-900/20"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
        </button>
      </div>
      <p className="text-center text-xs text-slate-500 font-light tracking-widest uppercase">
        Ввійдіть у стан потоку та дозвольте підсвідомості говорити
      </p>
    </div>
  );
}