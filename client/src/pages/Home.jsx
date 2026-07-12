import { motion } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  FileText,
  ImageIcon,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  Star,
  Table2,
  UploadCloud,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'PDF to Word',
    description: 'Convert documents into editable files without losing layout quality.',
    icon: FileText,
  },
  {
    title: 'Image conversion',
    description: 'Turn screenshots and scanned pages into polished, shareable assets.',
    icon: ImageIcon,
  },
  {
    title: 'Spreadsheet workflows',
    description: 'Extract and organize table data for reporting and analysis.',
    icon: Table2,
  },
  {
    title: 'Secure processing',
    description: 'Keep every file movement protected with enterprise-ready workflows.',
    icon: ShieldCheck,
  },
];

const stats = [
  { value: '10k+', label: 'files converted weekly' },
  { value: '99.9%', label: 'uptime for every workflow' },
  { value: '4.9/5', label: 'average customer rating' },
];

const steps = [
  {
    title: 'Upload',
    description: 'Drop in your documents in seconds and choose the target format.',
    icon: UploadCloud,
  },
  {
    title: 'Convert',
    description: 'Let the platform process everything instantly with smooth automation.',
    icon: Zap,
  },
  {
    title: 'Download',
    description: 'Get a polished result ready for sharing, storage, or editing.',
    icon: Clock3,
  },
];

const testimonials = [
  {
    quote: 'The UI feels premium and everything from upload to download is effortless.',
    name: 'Maya Chen',
    role: 'Product Design Lead',
  },
  {
    quote: 'QuickConvert Pro has replaced three separate tools for our team.',
    name: 'Jordan Alvarez',
    role: 'Operations Manager',
  },
  {
    quote: 'The conversion quality is outstanding and the experience is beautifully simple.',
    name: 'Lina Brooks',
    role: 'Freelance Consultant',
  },
];

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/90 p-8 shadow-2xl shadow-slate-950/30 sm:p-10 lg:p-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.2),_transparent_35%)]" />
        <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
              <Sparkles className="h-4 w-4" />
              Secure, lightning-fast document workflows
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Convert files in seconds without losing quality.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
              QuickConvert Pro helps modern teams turn PDFs, images, sheets, and documents into polished outputs with a beautifully simple experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/convert" className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Start free <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                <PlayCircle className="h-4 w-4" /> Watch demo
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-emerald-300">
                <BadgeCheck className="h-4 w-4" /> Trusted by 10k+ teams
              </span>
              <span>Drag and drop ready</span>
              <span>Instant downloads</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="rounded-[1.75rem] border border-cyan-400/20 bg-white/10 p-5 backdrop-blur-xl">
            <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-cyan-300">File upload studio</p>
                  <p className="mt-1 text-xl font-semibold text-white">Drop in your files</p>
                </div>
                <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-300">
                  <UploadCloud className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 rounded-[1.25rem] border border-dashed border-cyan-400/40 bg-cyan-500/10 p-6 text-center">
                <p className="text-lg font-semibold text-white">Upload your document</p>
                <p className="mt-2 text-sm leading-7 text-slate-400">PDF, Word, Excel, and images supported.</p>
                <button className="mt-5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-slate-100">
                  Choose files
                </button>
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

      <section className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <motion.div key={stat.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="rounded-2xl border border-white/10 bg-slate-900/70 p-5 shadow-lg shadow-slate-950/20">
            <p className="text-3xl font-semibold text-white">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-400">{stat.label}</p>
          </motion.div>
        ))}
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Features</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Everything you need for elegant document conversion.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {features.map(({ title, description, icon: Icon }) => (
            <motion.div key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/70 p-8 shadow-2xl shadow-slate-950/30 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Three simple steps to polished results.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {steps.map(({ title, description, icon: Icon }, index) => (
            <motion.div key={title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: index * 0.1 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/15 text-cyan-300">
                <Icon className="h-6 w-6" />
              </div>
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">0{index + 1}</div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30 sm:p-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Testimonials</p>
          <h2 className="mt-3 text-3xl font-semibold text-white">Loved by teams that value speed and polish.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {testimonials.map((item) => (
            <motion.div key={item.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-400">“{item.quote}”</p>
              <div className="mt-6">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8 text-center shadow-2xl shadow-slate-950/30 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Ready to begin?</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Turn everyday file work into a beautifully smooth experience.</h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
          Launch your first conversion in seconds and bring structure to every document flow.
        </p>
        <Link to="/register" className="mt-8 inline-flex items-center gap-2 rounded-full bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
          Create account <ArrowRight className="h-4 w-4" />
        </Link>
      </section>
    </div>
  );
}
