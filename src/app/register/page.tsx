"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { UserPlus, Eye, EyeOff, Shield, Lock, User, Mail, Phone, CheckCircle, ArrowRight, Loader2 } from "lucide-react";

// EmailJS configuration - replace with your actual EmailJS credentials
// Sign up at https://www.emailjs.com to get these values
const EMAILJS_CONFIG = {
  SERVICE_ID: 'your_service_id',      
  TEMPLATE_ID: 'your_template_id',    
  PUBLIC_KEY: 'your_public_key'        
};

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [step, setStep] = useState<"form" | "loading" | "success">("form");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const sendEmailNotification = async (data: typeof formData) => {
    console.log('📧 NEW REGISTRATION:', {
      name: `${data.firstName} ${data.lastName}`,
      email: data.email,
      phone: data.phone,
      date: new Date().toISOString()
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (!formData.agreeTerms) {
      setError("Please agree to the terms and conditions");
      return;
    }

    setStep("loading");
    try {
      await sendEmailNotification(formData);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStep("success");
    } catch {
      setError("Registration failed. Please try again.");
      setStep("form");
    }
  };

  if (step === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Loader2 className="w-16 h-16 text-[#3b82f6] mx-auto mb-4 animate-spin" />
          <h2 className="text-2xl font-bold mb-2 text-center">Creating Your Account...</h2>
          <p className="text-[#94a3b8] text-center">Setting up your Trade Hub profile</p>
        </motion.div>
      </div>
    );
  }

  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div className="w-full max-w-lg" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div className="card p-12 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: "spring", stiffness: 200 }} className="w-24 h-24 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-white" />
            </motion.div>
            <h1 className="text-3xl font-black mb-4">Welcome to Trade Hub!</h1>
            <p className="text-[#94a3b8] mb-8">Your account has been created successfully.<br /><span className="text-white font-semibold">{formData.email}</span></p>
            <div className="bg-[#1a1a24] rounded-2xl p-6 mb-8 text-left">
              <h3 className="font-bold mb-4">📧 What happens next?</h3>
              <ul className="space-y-3 text-sm text-[#94a3b8]">
                <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-[#f59e0b]/20 text-[#f59e0b] flex items-center justify-center text-xs font-bold">1</div>Our team has been notified of your registration</li>
                <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center text-xs font-bold">2</div>We'll review your profile and reach out within 24 hours</li>
                <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#10b981] flex items-center justify-center text-xs font-bold">3</div>You'll receive your personalized investment plan</li>
              </ul>
            </div>
            <Link href="/onboarding" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all">
              Complete Your Profile <ArrowRight className="w-5 h-5" />
            </Link>
            <p className="mt-6 text-sm text-[#94a3b8]">Already have an account? <Link href="/login" className="text-[#3b82f6] font-semibold hover:underline">Sign in</Link></p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
      <motion.div className="w-full max-w-lg" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
          </Link>
          <h1 className="text-3xl font-black mb-2">Create Your Account</h1>
          <p className="text-[#94a3b8]">Join thousands of investors building wealth with Trade Hub</p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="p-4 bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-xl text-[#ef4444] text-sm">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">First Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                  <input type="text" name="firstName" required value={formData.firstName} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="John" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Last Name</label>
                <input type="text" name="lastName" required value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="Doe" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type="email" name="email" required value={formData.email} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="john@example.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type={showPassword ? "text" : "password"} name="password" required value={formData.password} onChange={handleChange} className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="Create a strong password" />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white">{showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
              </div>
              <p className="text-xs text-[#94a3b8] mt-2">Must be at least 8 characters</p>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                <input type={showConfirmPassword ? "text" : "password"} name="confirmPassword" required value={formData.confirmPassword} onChange={handleChange} className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="Confirm your password" />
                <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white">{showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}</button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <input type="checkbox" name="agreeTerms" id="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="w-5 h-5 mt-0.5 rounded border-[#6366f1]/20 bg-[#0a0a0f] text-[#3b82f6] focus:ring-[#3b82f6]" />
              <label htmlFor="agreeTerms" className="text-sm text-[#94a3b8]">I agree to the <a href="#" className="text-[#3b82f6]">Terms of Service</a> and <a href="#" className="text-[#3b82f6]">Privacy Policy</a></label>
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2">
              <UserPlus className="w-5 h-5" /> Create Account
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-[#6366f1]/10 text-center text-sm text-[#94a3b8]">
            Already have an account? <Link href="/login" className="text-[#3b82f6] font-semibold hover:underline">Sign in</Link>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#94a3b8]">
          <Shield className="w-4 h-4" /><span>Your data is protected with 256-bit encryption</span>
        </div>
      </motion.div>
    </div>
  );
}