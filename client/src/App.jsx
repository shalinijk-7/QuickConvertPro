import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Convert from './pages/Convert';
import History from './pages/History';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

function AppShell({ children, showSidebar = false }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.14),_transparent_28%),linear-gradient(135deg,_#020617_0%,_#0f172a_50%,_#111827_100%)] text-slate-100">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-col px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        {showSidebar ? (
          <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
            <Sidebar />
            <div>{children}</div>
          </div>
        ) : (
          <div>{children}</div>
        )}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell><Home /></AppShell>} />
        <Route path="/login" element={<AppShell><Login /></AppShell>} />
        <Route path="/register" element={<AppShell><Register /></AppShell>} />
        <Route path="/dashboard" element={<AppShell showSidebar><Dashboard /></AppShell>} />
        <Route path="/convert" element={<AppShell showSidebar><Convert /></AppShell>} />
        <Route path="/history" element={<AppShell showSidebar><History /></AppShell>} />
        <Route path="/profile" element={<AppShell showSidebar><Profile /></AppShell>} />
        <Route path="*" element={<AppShell><NotFound /></AppShell>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;