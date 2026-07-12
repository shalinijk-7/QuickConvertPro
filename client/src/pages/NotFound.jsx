export default function NotFound() {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 text-center shadow-2xl shadow-slate-950/30">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">404</p>
      <h1 className="mt-3 text-3xl font-semibold text-white">Page not found</h1>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        The route you requested does not exist yet. This fallback page will be refined in the next iteration.
      </p>
    </div>
  );
}
