export default function StatsCard({ value, label, detail }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20">
      <p className="text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-cyan-300">{label}</p>
      <p className="mt-2 text-sm text-slate-400">{detail}</p>
    </div>
  );
}
