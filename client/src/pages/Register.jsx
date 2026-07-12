import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail, UserCircle2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      alert(res.data.message);

      setFormData({
        name: "",
        email: "",
        password: "",
      });

      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration Failed");
    }

    setLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-5xl flex-col gap-6 lg:flex-row"
    >
      <div className="flex-1 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl shadow-slate-950/30">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Authentication
        </p>

        <h1 className="mt-3 text-3xl font-semibold text-white">
          Create your account
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">
          Set up your QuickConvert Pro workspace and start converting files.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">

            <span className="mb-2 flex items-center gap-2 text-slate-400">
              <UserCircle2 className="h-4 w-4" />
              Full Name
            </span>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              required
              className="w-full bg-transparent outline-none"
            />

          </label>

          <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">

            <span className="mb-2 flex items-center gap-2 text-slate-400">
              <Mail className="h-4 w-4" />
              Email
            </span>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@gmail.com"
              required
              className="w-full bg-transparent outline-none"
            />

          </label>

          <label className="block rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-slate-300">

            <span className="mb-2 flex items-center gap-2 text-slate-400">
              <Lock className="h-4 w-4" />
              Password
            </span>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="********"
              required
              className="w-full bg-transparent outline-none"
            />

          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
            {loading ? "Creating..." : "Create Account"}

            <ArrowRight className="h-4 w-4" />
          </button>

        </form>

      </div>

      <div className="flex-1 rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/30">

        <h2 className="text-2xl font-semibold text-white">
          Why Join QuickConvert Pro?
        </h2>

        <ul className="mt-6 space-y-4 text-slate-400">

          <li>✅ Save Conversion History</li>

          <li>✅ Convert PDF, Word, Excel & Images</li>

          <li>✅ Secure Cloud Storage</li>

          <li>✅ Lightning Fast Conversion</li>

          <li>✅ Professional Dashboard</li>

        </ul>

        <Link
          to="/login"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-cyan-500 px-5 py-3 text-cyan-300 hover:bg-cyan-500 hover:text-white transition"
        >
          Already have an account?

          <ArrowRight className="h-4 w-4" />
        </Link>

      </div>

    </motion.div>
  );
}