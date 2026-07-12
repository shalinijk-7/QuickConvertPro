import { UploadCloud } from 'lucide-react';

export default function UploadBox() {
  return (
    <div className="rounded-3xl border border-dashed border-cyan-400/40 bg-cyan-500/10 p-8 text-center shadow-2xl shadow-cyan-950/20">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300">
        <UploadCloud className="h-8 w-8" />
      </div>
      <h3 className="mt-4 text-2xl font-semibold text-white">Drop files here</h3>
      <p className="mt-3 text-sm leading-7 text-slate-400">
        Drag and drop your documents to start a conversion workflow. This area will later connect to file handling logic.
      </p>
      <button className="mt-6 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
        Choose files
      </button>
    </div>
  );
}
