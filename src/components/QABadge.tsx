export default function QABadge({ audit }: { audit: { passed: boolean, notes: string } }) {
  return (
    <div className={`mt-6 p-4 rounded-2xl border ${audit.passed ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-amber-500/10 border-amber-500/30'}`}>
      <div className="flex items-center gap-2 mb-2">
        <div className={`p-1 rounded-full ${audit.passed ? 'bg-emerald-500' : 'bg-amber-500'}`}>
          <span className="text-[10px] text-black font-bold">🛡️</span>
        </div>
        <span className="text-sm font-bold uppercase tracking-tight">
          Verified by Senior Finance QA (o1)
        </span>
      </div>
      <p className="text-xs text-slate-400 italic">&quot;{audit.notes}&quot;</p>
    </div>
  );
}