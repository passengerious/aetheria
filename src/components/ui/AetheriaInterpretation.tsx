'use client';

export default function AetheriaInterpretation({ text }: { text: string }) {
  if (!text) return null;

  return (
    <div className="max-w-2xl mx-auto mt-8 p-8 bg-slate-900/20 border-l-2 border-violet-500/30 rounded-r-2xl backdrop-blur-sm">
      <h3 className="text-violet-400 text-xs font-bold uppercase tracking-[0.2em] mb-4">Тлумачення Провідника</h3>
      <p className="text-slate-300 leading-relaxed font-light italic">
        &quot;{text}&quot;
      </p>
    </div>
  );
}