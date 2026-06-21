"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { LogIn, Eye, EyeOff, Shield, Lock, User } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => { if (email && password) { window.location.href = "/dashboard"; } else { setError("Please enter valid credentials"); setLoading(false); } }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
      <motion.div className="w-full max-w-md" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
          </Link>
          <h1 className="text-3xl font-black mb-2">Welcome Back</h1>
          <p className="text-[#94a3b8]">Sign in to access your portfolio dashboard</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && <div className="p-4 bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-xl text-[#ef4444] text-sm">{error}</div>}

            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="your@email.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type={showPassword ? "text" : "password"} required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="Enter your password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white transition-colors">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded border-[#6366f1]/20 bg-[#0a0a0f]" /><span className="text-[#94a3b8]">Remember me</span></label>
              <a href="#" className="text-[#3b82f6] hover:underline">Forgot password?</a>
            </div>

            <button type="submit" disabled={loading} className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50">
              {loading ? (<><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</>) : (<><LogIn className="w-5 h-5" />Sign In</>)}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-[#6366f1]/10 text-center text-sm text-[#94a3b8]">
            Don't have an account? <Link href="/register" className="text-[#3b82f6] font-semibold hover:underline">Create one here</Link>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#94a3b8]">
          <Shield className="w-4 h-4" />
          <span>Your data is protected with 256-bit encryption</span>
        </div>
      </motion.div>
    </div>
  );
}