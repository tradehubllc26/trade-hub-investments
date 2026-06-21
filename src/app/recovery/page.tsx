"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Search, Shield, Scale, Key, Building, AlertCircle } from "lucide-react";

const services = [
  { icon: Search, title: "Blockchain Forensics", desc: "Advanced tracing techniques to follow stolen funds across multiple wallets and exchanges." },
  { icon: Shield, title: "Asset Protection", desc: "Secure analysis of compromised systems and implementation of advanced security measures." },
  { icon: Scale, title: "Legal Action", desc: "Strategic legal proceedings and coordination with international law enforcement." },
  { icon: Key, title: "Wallet Recovery", desc: "Expert technical solutions for retrieving access to corrupted wallets and forgotten passwords." },
  { icon: Building, title: "Exchange Recovery", desc: "Expert negotiation and dispute resolution with cryptocurrency exchanges." },
  { icon: AlertCircle, title: "Emergency Response", desc: "24/7 rapid response team for immediate action on fresh theft cases." },
];

export default function RecoveryPage() {
  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">RECOVERY SERVICES</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Cryptocurrency <span className="text-gradient">Recovery</span></h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">Professional recovery services for lost, stolen, or inaccessible cryptocurrency assets with proven success worldwide.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#13131a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{ value: "85%", label: "Recovery Success Rate" }, { value: "$52M+", label: "Assets Recovered" }, { value: "1,850+", label: "Cases Completed" }, { value: "28", label: "Countries Worldwide" }].map((stat, i) => (
              <motion.div key={i} className="text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <div className="text-4xl font-black text-[#10b981] mb-2">{stat.value}</div>
                <div className="text-[#94a3b8]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={i} className="card p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center mb-6">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-[#94a3b8]">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 bg-[#13131a]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div className="card p-12" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Need Recovery Services?</h2>
            <p className="text-xl text-[#94a3b8] mb-8">Contact our emergency response team immediately. Every second counts in cryptocurrency recovery.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all">
              Start Recovery Consultation <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}