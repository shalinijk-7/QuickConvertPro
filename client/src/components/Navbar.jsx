import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LayoutGrid, LogOut, Menu, Sparkles, UserCircle, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/login', label: 'Login' },
  { to: '/register', label: 'Register' },
];

const privateLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/convert', label: 'Convert' },
  { to: '/history', label: 'History' },
  { to: '/profile', label: 'Profile' },
];

export default function Navbar({ isAuthenticated = false, onLogout }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = isAuthenticated ? privateLinks : publicLinks;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled ? 'border-b border-white/10 bg-slate-950/80 backdrop-blur-xl' : 'bg-transparent'}`}>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white shadow-lg shadow-cyan-950/40">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-base font-semibold text-white">QuickConvert Pro</div>
            <div className="-mt-1 text-xs text-slate-400">Convert smarter, faster</div>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => `text-sm font-medium transition ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'}`}
            >
              {link.label}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <button onClick={onLogout} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10">
              <LogOut className="h-4 w-4" /> Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10">
                Login
              </Link>
              <Link to="/register" className="flex items-center gap-2 rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                Register
              </Link>
            </>
          )}
        </div>

        <button className="rounded-full border border-white/10 p-2 text-slate-200 md:hidden" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <NavLink key={link.to} to={link.to} onClick={() => setOpen(false)} className={({ isActive }) => `rounded-2xl px-3 py-2 text-sm font-medium ${isActive ? 'bg-cyan-500/15 text-cyan-300' : 'text-slate-300'}`}>
                  {link.label}
                </NavLink>
              ))}
              {isAuthenticated ? (
                <button onClick={() => { onLogout(); setOpen(false); }} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-left text-sm font-medium text-slate-200">Logout</button>
              ) : (
                <>
                  <Link to="/login" onClick={() => setOpen(false)} className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200">Login</Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="rounded-2xl bg-cyan-500 px-3 py-2 text-sm font-semibold text-slate-950">Register</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
