"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MessageCircle, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", investment: "", portfolio: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">GET STARTED</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Start Investing <span className="text-gradient">with Confidence</span></h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">Take the first step towards elite cryptocurrency investment management.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-3xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-6 mb-8">
                {[{ icon: Phone, title: "Phone & WhatsApp", value: "+44 7768 172246", sub: "Available 24/7" }, { icon: Mail, title: "Email", value: "Tradehubltd@pm.me", sub: "Response within 2 hours" }, { icon: MessageCircle, title: "WhatsApp Live Chat", value: "Instant support", sub: "~45 second response" }].map((contact, i) => (
                  <div key={i} className="card p-6 flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center flex-shrink-0"><contact.icon className="w-6 h-6 text-white" /></div>
                    <div><h3 className="font-bold text-lg">{contact.title}</h3><p className="text-[#3b82f6]">{contact.value}</p><p className="text-[#94a3b8] text-sm">{contact.sub}</p></div>
                  </div>
                ))}
              </div>
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4"><Clock className="w-5 h-5 text-[#3b82f6]" /><h3 className="font-bold">Business Hours</h3></div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-[#94a3b8]">Monday - Friday</span><span className="font-semibold">8:00 AM - 8:00 PM EST</span></div>
                  <div className="flex justify-between"><span className="text-[#94a3b8]">Saturday</span><span className="font-semibold">10:00 AM - 6:00 PM EST</span></div>
                  <div className="flex justify-between"><span className="text-[#94a3b8]">Sunday</span><span className="font-semibold">12:00 PM - 5:00 PM EST</span></div>
                  <div className="flex justify-between border-t border-[#6366f1]/10 pt-2 mt-2"><span className="text-[#10b981] font-semibold">Emergency Line</span><span className="font-semibold text-[#10b981]">24/7 Available</span></div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <div className="card p-8">
                {submitted ? (
                  <div className="text-center py-12"><CheckCircle className="w-16 h-16 text-[#10b981] mx-auto mb-4" /><h3 className="text-2xl font-bold mb-2">Thank You!</h3><p className="text-[#94a3b8]">We'll contact you within 2 hours.</p></div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="text-2xl font-bold mb-6">Investment Consultation Request</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div><label className="block text-sm font-semibold mb-2">Full Name *</label><input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="John Doe" /></div>
                      <div><label className="block text-sm font-semibold mb-2">Email *</label><input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="john@example.com" /></div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div><label className="block text-sm font-semibold mb-2">Phone *</label><input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="+1 (555) 000-0000" /></div>
                      <div><label className="block text-sm font-semibold mb-2">Investment</label><select value={formData.investment} onChange={(e) => setFormData({...formData, investment: e.target.value})} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"><option value="">Select</option><option value="1000-5000">$1,000 - $5,000</option><option value="5000-15000">$5,000 - $15,000</option><option value="15000-50000">$15,000 - $50,000</option><option value="50000+">$50,000+</option></select></div>
                    </div>
                    <div><label className="block text-sm font-semibold mb-2">Portfolio</label><select value={formData.portfolio} onChange={(e) => setFormData({...formData, portfolio: e.target.value})} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"><option value="">Select</option><option value="bronze">Bronze ($1,000/mo)</option><option value="gold">Gold ($5,000/mo)</option><option value="platinum">Platinum ($15,000/mo)</option><option value="custom">Custom</option></select></div>
                    <div><label className="block text-sm font-semibold mb-2">Message</label><textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} rows={4} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6] resize-none" placeholder="Your investment goals..." /></div>
                    <button type="submit" className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2">Submit <Send className="w-5 h-5" /></button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}