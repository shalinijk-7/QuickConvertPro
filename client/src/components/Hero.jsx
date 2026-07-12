import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

export default function Hero({ eyebrow, title, subtitle }) {
  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/90 p-8 shadow-2xl shadow-slate-950/30 md:p-12">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">{subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/register" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
              Start free <ArrowRight className="h-4 w-4" />
            </a>
            <a href="/convert" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
              <PlayCircle className="h-4 w-4" /> Watch demo
            </a>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="rounded-[1.75rem] border border-cyan-500/20 bg-white/5 p-6 backdrop-blur-xl">
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-cyan-300">Ready to convert</p>
                <p className="mt-1 text-xl font-semibold text-white">Drop in your files</p>
              </div>
              <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-300">⚡</div>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-slate-300">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">PDF → Word</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Image → PDF</div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Spreadsheet cleanup</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
