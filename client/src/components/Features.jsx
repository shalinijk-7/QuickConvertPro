import { FileText, Image, Table2, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'PDF to Word',
    description: 'Convert documents into editable files while preserving layout and structure.',
    icon: FileText,
  },
  {
    title: 'Image conversion',
    description: 'Turn scanned content and pictures into crisp, downloadable assets.',
    icon: Image,
  },
  {
    title: 'Spreadsheet workflows',
    description: 'Extract data into clean tables for analysis and reporting.',
    icon: Table2,
  },
  {
    title: 'Secure delivery',
    description: 'Protect every upload with polished workflows and trusted processing.',
    icon: ShieldCheck,
  },
];

export default function Features() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30">
      <div className="mb-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Capabilities</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">A high-end toolkit for modern document work.</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {features.map(({ title, description, icon: Icon }) => (
          <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
