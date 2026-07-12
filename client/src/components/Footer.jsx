import { ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-slate-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">QuickConvert Pro</p>
            <p className="text-xs text-slate-500">Fast, elegant document conversion</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <Link to="/" className="transition hover:text-white">Home</Link>
          <Link to="/dashboard" className="transition hover:text-white">Dashboard</Link>
          <Link to="/convert" className="transition hover:text-white">Convert</Link>
          <Link to="/register" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-white transition hover:bg-white/10">
            Get started <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}