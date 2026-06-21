"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Wallet, TrendingUp, Shield, ArrowRight, CheckCircle, Upload, User, CreditCard, Target, Bell } from "lucide-react";

const steps = [
  { icon: User, title: "Complete Your Profile", desc: "Add your personal details and investment preferences", completed: false },
  { icon: Target, title: "Set Your Goals", desc: "Define your investment goals and risk tolerance", completed: false },
  { icon: CreditCard, title: "Make a Deposit", desc: "Fund your account to start investing", completed: false },
  { icon: TrendingUp, title: "Choose Your Plan", desc: "Select the investment portfolio that suits you", completed: false },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [profileComplete, setProfileComplete] = useState(false);
  const [goalsComplete, setGoalsComplete] = useState(false);

  const handleProfileComplete = () => {
    setProfileComplete(true);
    setCurrentStep(1);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="bg-[#13131a] border-b border-[#6366f1]/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black">TH</div>
            <span className="font-bold text-lg hidden sm:block">Trade Hub</span>
          </Link>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#94a3b8] hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-bold">JD</div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12">
        {/* Welcome Banner */}
        <motion.div 
          className="card p-8 mb-8 bg-gradient-to-r from-[#3b82f6]/10 to-[#06b6d4]/10 border-[#3b82f6]/20"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-3xl font-black">
              JD
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-3xl font-black mb-2">Welcome, John Doe! 👋</h1>
              <p className="text-[#94a3b8]">Complete these steps to start your investment journey with Trade Hub.</p>
            </div>
            <div className="text-center p-4 bg-[#1a1a24] rounded-2xl">
              <div className="text-4xl font-black text-[#3b82f6]">0%</div>
              <div className="text-sm text-[#94a3b8]">Profile Complete</div>
            </div>
          </div>
        </motion.div>

        {/* Progress Steps */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className={`card p-6 text-center relative ${i === currentStep ? 'border-[#3b82f6]' : i < currentStep ? 'border-[#10b981]' : 'opacity-60'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {i < currentStep && (
                <div className="absolute top-4 right-4">
                  <CheckCircle className="w-5 h-5 text-[#10b981]" />
                </div>
              )}
              <div className={`w-12 h-12 rounded-xl mx-auto mb-4 flex items-center justify-center ${i === currentStep ? 'bg-gradient-to-br from-[#3b82f6] to-[#06b6d4]' : i < currentStep ? 'bg-[#10b981]' : 'bg-[#1a1a24]'}`}>
                <step.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-[#94a3b8]">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Current Step Content */}
        <motion.div 
          className="card p-8"
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {currentStep === 0 && (
            <>
              <h2 className="text-2xl font-bold mb-6">Complete Your Profile</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input type="text" defaultValue="John Doe" className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input type="email" defaultValue="john@example.com" className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input type="tel" defaultValue="+1 (555) 000-0000" className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Country</label>
                  <select className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]">
                    <option>United States</option>
                    <option>United Kingdom</option>
                    <option>Canada</option>
                    <option>Australia</option>
                    <option>Germany</option>
                  </select>
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-semibold mb-2">Profile Photo</label>
                <div className="border-2 border-dashed border-[#6366f1]/30 rounded-xl p-8 text-center hover:border-[#3b82f6] transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-[#94a3b8] mx-auto mb-4" />
                  <p className="text-[#94a3b8]">Click to upload or drag and drop</p>
                  <p className="text-xs text-[#94a3b8] mt-2">PNG, JPG up to 10MB</p>
                </div>
              </div>
              <button onClick={handleProfileComplete} className="mt-8 w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2">
                Save & Continue <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}

          {currentStep === 1 && (
            <>
              <h2 className="text-2xl font-bold mb-6">Set Your Investment Goals</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-2">Primary Investment Goal</label>
                  <div className="grid md:grid-cols-3 gap-4">
                    {["Wealth Growth", "Passive Income", "Retirement Planning"].map((goal) => (
                      <button key={goal} className="p-4 bg-[#1a1a24] rounded-xl text-center hover:bg-[#3b82f6]/20 border border-[#6366f1]/20 hover:border-[#3b82f6] transition-all">
                        <Target className="w-8 h-8 mx-auto mb-2 text-[#3b82f6]" />
                        <span className="font-semibold">{goal}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Risk Tolerance</label>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-[#94a3b8]">Conservative</span>
                    <input type="range" min="1" max="5" defaultValue="3" className="flex-1 accent-[#3b82f6]" />
                    <span className="text-sm text-[#94a3b8]">Aggressive</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Investment Experience</label>
                  <select className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]">
                    <option>Beginner - New to crypto</option>
                    <option>Intermediate - Some experience</option>
                    <option>Advanced - Experienced trader</option>
                    <option>Expert - Professional investor</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Investment Timeline</label>
                  <select className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]">
                    <option>Short-term (6-12 months)</option>
                    <option>Medium-term (1-3 years)</option>
                    <option>Long-term (3-5+ years)</option>
                  </select>
                </div>
              </div>
              <button onClick={() => setCurrentStep(2)} className="mt-8 w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2">
                Save & Continue <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}

          {currentStep === 2 && (
            <>
              <h2 className="text-2xl font-bold mb-6">Choose Your Investment Plan</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { name: "Bronze", price: "$1,000", returns: "45-85%", color: "from-amber-600 to-amber-800" },
                  { name: "Gold", price: "$5,000", returns: "85-150%", color: "from-yellow-400 to-amber-500", popular: true },
                  { name: "Platinum", price: "$15,000", returns: "120-250%", color: "from-slate-300 to-slate-500" },
                ].map((plan) => (
                  <div key={plan.name} className={`card p-6 text-center relative ${plan.popular ? 'border-2 border-[#14b8a6]' : ''}`}>
                    {plan.popular && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#14b8a6] to-[#06b6d4] text-xs font-bold px-4 py-1 rounded-full">POPULAR</div>}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-2xl font-black mx-auto mb-4`}>
                      {plan.name[0]}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                    <div className="text-3xl font-black text-[#3b82f6] mb-2">{plan.price}</div>
                    <div className="text-sm text-[#94a3b8] mb-4">per month</div>
                    <div className="text-[#10b981] font-semibold mb-6">Target: {plan.returns}/year</div>
                    <button className={`w-full py-3 rounded-xl font-semibold transition-all ${plan.popular ? 'bg-gradient-to-r from-[#14b8a6] to-[#06b6d4] text-white' : 'bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20'}`}>
                      Select Plan
                    </button>
                  </div>
                ))}
              </div>
              <button onClick={() => setCurrentStep(3)} className="mt-8 w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2">
                Continue to Deposit <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}

          {currentStep === 3 && (
            <>
              <h2 className="text-2xl font-bold mb-6">Fund Your Account</h2>
              <div className="card p-8 bg-[#1a1a24] text-center mb-8">
                <Wallet className="w-16 h-16 mx-auto mb-4 text-[#3b82f6]" />
                <h3 className="text-xl font-bold mb-2">Your Account Balance</h3>
                <div className="text-5xl font-black text-[#94a3b8] mb-4">$0.00</div>
                <p className="text-[#94a3b8]">Make a deposit to start investing</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="card p-6 hover:border-[#3b82f6] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/20 flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <h4 className="font-bold text-center mb-2">Credit/Debit Card</h4>
                  <p className="text-sm text-[#94a3b8] text-center">Instant funding</p>
                </div>
                <div className="card p-6 hover:border-[#3b82f6] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/20 flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <h4 className="font-bold text-center mb-2">Cryptocurrency</h4>
                  <p className="text-sm text-[#94a3b8] text-center">Deposit BTC, ETH, USDT</p>
                </div>
                <div className="card p-6 hover:border-[#3b82f6] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#3b82f1]/20 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <h4 className="font-bold text-center mb-2">Bank Transfer</h4>
                  <p className="text-sm text-[#94a3b8] text-center">Wire or SWIFT transfer</p>
                </div>
                <div className="card p-6 hover:border-[#3b82f6] transition-all cursor-pointer">
                  <div className="w-12 h-12 rounded-xl bg-[#3b82f6]/20 flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <h4 className="font-bold text-center mb-2">Other Methods</h4>
                  <p className="text-sm text-[#94a3b8] text-center">Various payment options</p>
                </div>
              </div>

              <div className="mt-8 p-6 bg-[#13131a] rounded-xl border border-[#6366f1]/20">
                <h4 className="font-bold mb-4">Minimum Deposit Requirements</h4>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-black text-[#3b82f6]">$1,000</div>
                    <div className="text-sm text-[#94a3b8]">Bronze Plan</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-[#14b8a6]">$5,000</div>
                    <div className="text-sm text-[#94a3b8]">Gold Plan</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-[#94a3b8]">$15,000</div>
                    <div className="text-sm text-[#94a3b8]">Platinum Plan</div>
                  </div>
                </div>
              </div>

              <Link href="/contact" className="mt-8 w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2 text-center block">
                Contact Us to Make a Deposit <ArrowRight className="w-5 h-5" />
              </Link>
            </>
          )}
        </motion.div>

        {/* Help Section */}
        <motion.div 
          className="mt-8 card p-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-[#94a3b8] mb-4">Need help getting started?</p>
          <Link href="/contact" className="inline-flex items-center gap-2 text-[#3b82f6] font-semibold hover:underline">
            Contact our onboarding team <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </main>
    </div>
  );
}