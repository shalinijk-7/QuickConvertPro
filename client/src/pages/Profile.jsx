import { motion } from 'framer-motion';
import { Bell, CreditCard, ShieldCheck, UserCircle2 } from 'lucide-react';

export default function Profile() {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="space-y-6">
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Account</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Profile settings</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
          Manage your personal details, preferences, and account security from a beautifully organized workspace.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-300">
              <UserCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="font-semibold text-white">Alicia Brooks</p>
              <p className="text-sm text-slate-400">Product designer</p>
            </div>
          </div>
          <div className="mt-6 space-y-3 text-sm text-slate-400">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Email: alicia@quickconvert.pro</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Plan: Pro</div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">Workspace: 3 active projects</div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <div className="flex items-center gap-2 text-cyan-300">
              <Bell className="h-5 w-5" />
              <h2 className="text-lg font-semibold text-white">Notifications</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-400">Receive updates when files finish processing or a conversion needs attention.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <div className="flex items-center gap-2 text-cyan-300">
              <ShieldCheck className="h-5 w-5" />
              <h2 className="text-lg font-semibold text-white">Security</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-400">Two-factor authentication and encrypted storage are ready for your team.</p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-2xl shadow-slate-950/30">
            <div className="flex items-center gap-2 text-cyan-300">
              <CreditCard className="h-5 w-5" />
              <h2 className="text-lg font-semibold text-white">Billing</h2>
            </div>
            <p className="mt-3 text-sm leading-7 text-slate-400">Your subscription is active and renews automatically every month.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
