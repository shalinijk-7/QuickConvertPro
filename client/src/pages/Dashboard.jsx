import { motion } from 'framer-motion';
import { BarChart3, FileCheck2, FolderPlus, Sparkles, Zap } from 'lucide-react';

const stats = [
  { label: 'Files converted', value: '248', icon: FileCheck2, accent: 'text-emerald-300' },
  { label: 'Storage used', value: '18.2 GB', icon: FolderPlus, accent: 'text-cyan-300' },
  { label: 'Avg. speed', value: '2.4s', icon: Zap, accent: 'text-amber-300' },
  { label: 'This week', value: '+24%', icon: BarChart3, accent: 'text-fuchsia-300' },
];

export default function Dashboard() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Workspace</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Dashboard overview</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
          Monitor your activity, track productivity, and jump back into recent conversions in seconds.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ label, value, icon: Icon, accent }) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20">
            <div className={`mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/5 ${accent}`}>
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-3xl font-semibold text-white">{value}</p>
            <p className="mt-2 text-sm text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Recent activity</p>
              <h2 className="mt-2 text-xl font-semibold text-white">Your latest conversions</h2>
            </div>
            <div className="rounded-full bg-cyan-500/10 p-2 text-cyan-300">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-6 space-y-3">
            {['Quarterly-report.pdf', 'Invoice-2024.png', 'Financials.xlsx'].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                <span className="text-sm text-slate-300">{item}</span>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">Completed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-6 shadow-2xl shadow-slate-950/30">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Quick actions</p>
          <h2 className="mt-2 text-xl font-semibold text-white">Start a new job</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-300">
            <a href="/convert" className="block rounded-2xl border border-white/10 bg-white/5 p-3">Convert a new file</a>
            <a href="/history" className="block rounded-2xl border border-white/10 bg-white/5 p-3">Review conversion history</a>
            <a href="/profile" className="block rounded-2xl border border-white/10 bg-white/5 p-3">Update your preferences</a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
