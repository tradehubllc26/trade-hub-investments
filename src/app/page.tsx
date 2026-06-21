"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, TrendingUp, Shield, Zap, Users, Globe, Award } from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0f] via-[#13131a] to-[#1a1a24]" />
        
        {/* Animated grid */}
        <div className="absolute inset-0 opacity-20" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(59, 130, 246, 0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }} />

        <motion.div 
          className="relative z-10 text-center max-w-5xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#3b82f6]/10 border border-[#3b82f6]/20 rounded-full text-sm font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3b82f6] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3b82f6]"></span>
              </span>
              Trusted by 2,500+ Investors Worldwide
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
            <span className="text-gradient">Elite Cryptocurrency</span>
            <br />
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] bg-clip-text text-transparent">
              Investment & Intelligence
            </span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-[#94a3b8] mb-10 max-w-3xl mx-auto">
            Access institutional-grade investment strategies, advanced market intelligence, and expert recovery services for the world's most promising digital assets.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="group px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all"
            >
              View Investment Plans
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/markets"
              className="px-8 py-4 border-2 border-[#3b82f6] text-[#3b82f6] rounded-2xl font-bold text-lg hover:bg-[#3b82f6]/10 transition-all"
            >
              View Market Intelligence
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div variants={itemVariants} className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "$500M+", label: "Assets Under Management" },
              { value: "167%", label: "Average Annual Returns" },
              { value: "2,500+", label: "Satisfied Clients" },
              { value: "98.7%", label: "Client Satisfaction" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-black text-[#3b82f6] mb-1">{stat.value}</div>
                <div className="text-sm text-[#94a3b8]">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-[#94a3b8]/50 rounded-full flex justify-center">
            <motion.div 
              className="w-1.5 h-3 bg-[#3b82f6] rounded-full mt-2"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 bg-[#13131a]">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-4">
              WHY CHOOSE US
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Institutional-Grade <span className="text-gradient">Investment Platform</span>
            </h2>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">
              We combine cutting-edge technology with proven investment strategies to deliver exceptional results.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: TrendingUp, title: "Proven Returns", desc: "Average annual returns of 167% across our client portfolio with systematic risk management." },
              { icon: Shield, title: "Bank-Level Security", desc: "Multi-signature cold storage, 2FA authentication, and institutional-grade encryption protocols." },
              { icon: Zap, title: "Real-Time Execution", desc: "Sub-second trade execution with advanced algorithms capturing market opportunities 24/7." },
              { icon: Users, title: "Expert Team", desc: "50+ professionals from Goldman Sachs, Morgan Stanley, and Renaissance Technologies." },
              { icon: Globe, title: "Global Reach", desc: "Serving investors from 50+ countries with localized support and multi-currency support." },
              { icon: Award, title: "Award Winning", desc: "Recognized as a Top 10 Crypto Investment Platform by industry analysts for 3 consecutive years." },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="card p-8 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[#94a3b8]">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-4">
              INVESTMENT PLANS
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Choose Your <span className="text-gradient">Wealth Building Path</span>
            </h2>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">
              Select from our tiered investment plans designed to match your wealth-building goals.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { tier: "Bronze", price: "$1,000", returns: "45-85%", color: "from-amber-600 to-amber-800", popular: false },
              { tier: "Gold", price: "$5,000", returns: "85-150%", color: "from-yellow-400 to-amber-500", popular: true },
              { tier: "Platinum", price: "$15,000", returns: "120-250%", color: "from-slate-300 to-slate-500", popular: false },
            ].map((plan, i) => (
              <motion.div
                key={i}
                className={`card relative overflow-hidden ${plan.popular ? 'border-2 border-[#14b8a6]' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-[#14b8a6] to-[#06b6d4] text-center py-2 text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className={`p-8 pt-16`}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center text-2xl font-black mb-6 mx-auto`}>
                    {plan.tier[0]}
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-2">{plan.tier} Portfolio</h3>
                  <div className="text-center mb-6">
                    <span className="text-4xl font-black text-[#3b82f6]">{plan.price}</span>
                    <span className="text-[#94a3b8]">/month</span>
                  </div>
                  <div className="text-center py-3 px-4 bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl mb-6">
                    <span className="text-[#10b981] font-bold">Target Returns: {plan.returns}/year</span>
                  </div>
                  <Link
                    href="/services"
                    className={`block text-center py-3 rounded-xl font-semibold transition-all ${
                      plan.popular 
                        ? 'bg-gradient-to-r from-[#14b8a6] to-[#06b6d4] text-white hover:shadow-lg hover:shadow-[#14b8a6]/30' 
                        : 'bg-[#3b82f6]/10 text-[#3b82f6] hover:bg-[#3b82f6]/20'
                    }`}
                  >
                    Learn More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-[#13131a]">
        <motion.div 
          className="max-w-4xl mx-auto text-center card p-12"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Ready to Start Your <span className="text-gradient">Wealth Journey?</span>
          </h2>
          <p className="text-xl text-[#94a3b8] mb-8 max-w-2xl mx-auto">
            Join thousands of successful investors who trust Trade Hub Investments for their cryptocurrency portfolio management.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all"
            >
              Start Your Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/results"
              className="px-8 py-4 border-2 border-[#94a3b8]/30 text-[#94a3b8] rounded-2xl font-bold text-lg hover:border-[#3b82f6] hover:text-[#3b82f6] transition-all"
            >
              View Client Results
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}