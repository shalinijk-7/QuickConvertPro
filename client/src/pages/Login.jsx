import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      alert("Login Successful");

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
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
      <div className="flex-1 rounded-[2rem] border border-white/10 bg-slate-900/70 p-8 shadow-2xl">

        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Authentication
        </p>

        <h1 className="mt-3 text-3xl font-semibold text-white">
          Welcome Back
        </h1>

        <p className="mt-3 text-slate-400">
          Login to continue using QuickConvert Pro.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          <label className="block rounded-2xl border border-white/10 bg-white/5 p-3">

            <span className="mb-2 flex items-center gap-2 text-slate-400">
              <Mail size={18}/>
              Email
            </span>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white"
              required
            />

          </label>

          <label className="block rounded-2xl border border-white/10 bg-white/5 p-3">

            <span className="mb-2 flex items-center gap-2 text-slate-400">
              <Lock size={18}/>
              Password
            </span>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full bg-transparent outline-none text-white"
              required
            />

          </label>

          <button
            type="submit"
            disabled={loading}
            className="rounded-full bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400 transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

        </form>

      </div>

      <div className="flex-1 rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-8">

        <h2 className="text-2xl font-semibold text-white">
          New Here?
        </h2>

        <p className="mt-4 text-slate-400">
          Create your account and start converting files instantly.
        </p>

        <Link
          to="/register"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-white hover:bg-white/10"
        >
          Create Account
          <ArrowRight size={18}/>
        </Link>

      </div>

    </motion.div>
  );
}