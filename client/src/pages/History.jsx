import { motion } from 'framer-motion';
import HistoryTable from '../components/HistoryTable';

export default function History() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Activity</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Conversion history</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
          Review recent uploads and monitor the status of every transformation in one place.
        </p>
      </div>
      <HistoryTable />
    </motion.div>
  );
}