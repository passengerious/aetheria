'use client';

import { useState } from 'react';
import { generateSubconsciousArt } from '@/app/actions/aetheria';
import AetheriaNode from '@/components/canvas/AetheriaNode';
import SubconsciousInput from '@/components/ui/SubconsciousInput';
import AetheriaInterpretation from '@/components/ui/AetheriaInterpretation';
import { Eye, Mountain, RefreshCcw } from 'lucide-react';

// 1. Чіткий інтерфейс для даних арт-об'єкта
interface AetheriaArtResponse {
  baseColor: string;
  emissiveColor: string;
  scale: [number, number, number];
  geometry: 'sphere' | 'torus' | 'knot' | 'blob';
  roughness: number;
  distort: number;
  speed: number;
  interpretation: string;
}

// Тип для повідомлень історії
interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export default function AetheriaPage() {
  const [loading, setLoading] = useState<boolean>(false);
  
  // 2. Замінюємо <any> на <AetheriaArtResponse | null>
  const [artData, setArtData] = useState<AetheriaArtResponse | null>(null);
  
  const [history, setHistory] = useState<ChatMessage[]>([]);

  const handleGenerate = async (input: string) => {
    setLoading(true);
    
    const newMessages: ChatMessage[] = [
      ...history, 
      { role: 'user', content: input }
    ];

    try {
      // 3. Додаємо приведення типу до результату функції
      const data = await generateSubconsciousArt(newMessages) as AetheriaArtResponse;
      setArtData(data);
      
      setHistory([
        ...newMessages, 
        { role: 'assistant', content: data.interpretation }
      ]);
    } catch (error) {
      console.error("Aetheria Sync Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const resetArt = () => {
    setArtData(null);
    setHistory([]);
  };

  return (
    <main className="min-h-screen bg-[#02040a] text-slate-200 selection:bg-violet-500/30">
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 flex flex-col items-center">
        
        {/* Header */}
        <header className="mb-8 text-center animate-in fade-in duration-1000">
          <div className="flex justify-center mb-4 gap-4">
            <div className="p-3 rounded-full bg-slate-900 border border-slate-800 shadow-inner">
              <Mountain className="w-6 h-6 text-violet-400" />
            </div>
            {history.length > 0 && (
              <button 
                onClick={resetArt}
                className="p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-violet-500/50 transition-colors"
                title="Очистити пам'ять"
              >
                <RefreshCcw className="w-6 h-6 text-slate-500" />
              </button>
            )}
          </div>
          <h1 className="text-4xl font-light tracking-[0.3em] uppercase mb-2">Aetheria</h1>
        </header>

        {/* 3D Stage */}
        <div className="w-full mb-8 relative min-h-[600px] flex items-center justify-center">
          {!artData && !loading && (
            <div className="text-center py-20 opacity-40">
              <Eye className="w-12 h-12 mx-auto mb-4" />
              <p className="font-light tracking-widest uppercase text-xs">Простір готовий до втілення</p>
            </div>
          )}

          {loading && (
            <div className="absolute inset-0 flex items-center justify-center z-20 backdrop-blur-sm">
              <div className="w-16 h-16 border-t-2 border-violet-500 rounded-full animate-spin" />
            </div>
          )}

          {artData && (
            <div className="w-full transition-opacity duration-1000">
              <AetheriaNode 
                baseColor={artData.baseColor} 
                speed={artData.speed} 
                distort={artData.distort}
                geometry={artData.geometry}
                scaleVector={artData.scale}
              />
            </div>
          )}
        </div>

        {/* Interaction Layer */}
        <section className="w-full max-w-3xl">
          <SubconsciousInput onGenerate={handleGenerate} loading={loading} />
          
          {artData && (
            <div className="mt-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <AetheriaInterpretation text={artData.interpretation} />
              <p className="text-[10px] text-center text-slate-600 mt-4 tracking-widest uppercase">
                Об&apos;єкт пам&apos;ятає ваші попередні слова ({history.length / 2} кроків еволюції)
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}