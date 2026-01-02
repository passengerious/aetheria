export default function AnomalyList({ anomalies }: { anomalies: string[] }) {
  return (
    <div className="space-y-3 mt-6">
      <h4 className="text-xs font-bold text-rose-500 uppercase tracking-widest flex items-center gap-2">
        ⚠️ Critical Anomalies Detected
      </h4>
      {anomalies.map((anomaly, i) => (
        <div key={i} className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-sm text-rose-200">
          {anomaly}
        </div>
      ))}
    </div>
  );
}