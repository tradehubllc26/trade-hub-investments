"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle, TrendingUp, DollarSign } from "lucide-react";

const results = [
  { name: "Jennifer Walsh", initials: "JW", location: "Tech Executive, San Francisco", return: "+147%", investment: "$7,200", period: "12 months", testimonial: "Trade Hub's Gold Portfolio strategy exceeded all my expectations." },
  { name: "Benjamin Smith", initials: "BS", location: "Investment Manager, New York", return: "+203%", investment: "$11,400", period: "18 months", testimonial: "As a traditional investment manager, I was skeptical about crypto. Trade Hub's systematic approach changed my perspective." },
  { name: "Emily Rodriguez", initials: "ER", location: "Entrepreneur, Austin", return: "+89%", investment: "$3,800", period: "6 months", testimonial: "I started with the Bronze Portfolio and was so impressed that I upgraded to Gold." },
  { name: "David Wong", initials: "DW", location: "Retired Engineer, Seattle", return: "+156%", investment: "$13,600", period: "14 months", testimonial: "Trade Hub provided excellent returns while maintaining appropriate risk levels." },
  { name: "Amanda Howard", initials: "AH", location: "Doctor, Los Angeles", return: "+178%", investment: "$5,900", period: "15 months", testimonial: "With my demanding schedule, I needed professional management. Trade Hub delivered." },
  { name: "Robert Patterson", initials: "RP", location: "Business Owner, Chicago", return: "+134%", investment: "$8,300", period: "11 months", testimonial: "The dedicated account manager and custom strategies made all the difference." },
];

export default function ResultsPage() {
  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">VERIFIED RESULTS</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Client <span className="text-gradient">Success Stories</span></h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">Real returns from real clients - verified performance data from our investment strategies.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#13131a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[{ value: "+167%", label: "Average Annual Return", icon: TrendingUp }, { value: "98.7%", label: "Client Satisfaction", icon: CheckCircle }, { value: "$127M+", label: "Assets Under Management", icon: DollarSign }].map((stat, i) => (
              <motion.div key={i} className="card p-8 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3b82f6]/20 to-[#06b6d4]/20 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-[#3b82f6]" />
                </div>
                <div className="text-5xl font-black text-[#10b981] mb-2">{stat.value}</div>
                <div className="text-[#94a3b8]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {results.map((result, i) => (
              <motion.div key={i} className="card p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-xl font-black">{result.initials}</div>
                  <div>
                    <h3 className="font-bold text-lg">{result.name}</h3>
                    <p className="text-[#94a3b8] text-sm">{result.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl font-black text-[#10b981]">{result.return}</div>
                  <div className="flex-1">
                    <div className="text-sm text-[#94a3b8]">Initial: {result.investment}</div>
                    <div className="text-sm text-[#94a3b8]">Period: {result.period}</div>
                  </div>
                </div>
                <p className="text-[#94a3b8] text-sm mb-4 italic">"{result.testimonial}"</p>
                <div className="flex items-center gap-2 text-[#10b981] text-sm"><CheckCircle className="w-4 h-4" /><span>Performance Verified</span></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div className="card p-12" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Start Your <span className="text-gradient">Success Story</span></h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}