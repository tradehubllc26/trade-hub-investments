"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Award, Users, TrendingUp, Shield, Clock, Target } from "lucide-react";

const team = [
  { name: "Alexandra Morrison", role: "Chief Executive Officer", initials: "AM", bio: "Former Goldman Sachs VP turned crypto pioneer with 15+ years in traditional finance and 8 years in cryptocurrency markets.", stats: { experience: "15+ Years", assets: "$500M+", team: "50+ Staff" } },
  { name: "David Kim", role: "Chief Financial Officer", initials: "DK", bio: "Ex-Morgan Stanley portfolio manager with deep expertise in risk management and regulatory compliance.", stats: { experience: "12+ Years", compliance: "100%", certifications: "CFA, CPA" } },
  { name: "Aria Coleman", role: "Chief Technology Officer", initials: "AC", bio: "Blockchain architect and former Ethereum core developer who built the proprietary trading algorithms.", stats: { experience: "10+ Years", volume: "$2B+/day", security: "99.9%" } },
  { name: "Marcus Huang", role: "Head of Asset Management", initials: "MH", bio: "Quant analyst and former Renaissance Technologies trader achieving 85-250% annual returns.", stats: { experience: "14+ Years", returns: "167%", clients: "2,500+" } },
  { name: "Victoria Castro", role: "Treasury Manager", initials: "VC", bio: "Former BlackRock treasury specialist managing $180M+ in client assets with zero loss record.", stats: { experience: "11+ Years", assets: "$180M+", loss: "0%" } },
  { name: "Rachel Thompson", role: "Head of Research", initials: "RT", bio: "PhD in Cryptography from MIT and former Chainalysis researcher with 89% prediction accuracy.", stats: { education: "PhD MIT", accuracy: "89%", papers: "25+" } },
];

const values = [
  { icon: Shield, title: "Security First", desc: "Your assets are protected with bank-level security, multi-signature wallets, and institutional-grade encryption." },
  { icon: TrendingUp, title: "Performance Driven", desc: "We measure our success by your returns. Our algorithms are designed to maximize risk-adjusted gains." },
  { icon: Users, title: "Client Focused", desc: "Every decision we make starts with asking: 'How does this benefit our clients?'" },
  { icon: Award, title: "Excellence", desc: "We recruit only the best talent and continuously invest in research to stay ahead of market trends." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">
              ABOUT US
            </span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">
              Meet Our <span className="text-gradient">Elite Team</span>
            </h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">
              World-class experts with decades of combined experience in cryptocurrency, finance, and technology.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-[#13131a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "50+", label: "Expert Team Members", icon: Users },
              { value: "2,500+", label: "Satisfied Clients", icon: Target },
              { value: "$500M+", label: "Assets Under Management", icon: TrendingUp },
              { value: "167%", label: "Average Annual Returns", icon: Award },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3b82f6]/20 to-[#06b6d4]/20 flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-[#3b82f6]" />
                </div>
                <div className="text-4xl font-black text-[#3b82f6] mb-2">{stat.value}</div>
                <div className="text-[#94a3b8]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={i}
                className="card p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="relative w-24 h-24 mx-auto mb-6">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-3xl font-black text-white">
                    {member.initials}
                  </div>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
                </div>
                <h3 className="text-xl font-bold text-center mb-1">{member.name}</h3>
                <p className="text-[#3b82f6] text-sm font-semibold text-center uppercase tracking-wider mb-4">{member.role}</p>
                <p className="text-[#94a3b8] text-sm text-center mb-6">{member.bio}</p>
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#6366f1]/10">
                  {Object.entries(member.stats).slice(0, 3).map(([key, value], j) => (
                    <div key={j} className="text-center">
                      <div className="text-lg font-bold text-[#10b981]">{value}</div>
                      <div className="text-xs text-[#94a3b8] capitalize">{key}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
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
              OUR VALUES
            </span>
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Built on <span className="text-gradient">Excellence</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={i}
                className="card p-8 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-[#94a3b8] text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            className="card p-12"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-black mb-6">
              Ready to Work with <span className="text-gradient">The Best?</span>
            </h2>
            <p className="text-xl text-[#94a3b8] mb-8">
              Join our team of successful investors and experience institutional-grade investment management.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}