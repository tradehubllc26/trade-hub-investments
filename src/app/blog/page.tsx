"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp } from "lucide-react";

const blogPosts = [
  { id: 1, title: "Bitcoin Halving 2024: What Investors Need to Know", excerpt: "The upcoming Bitcoin halving event is expected to have significant implications for the crypto market.", date: "June 15, 2024", category: "Market Analysis", readTime: "8 min read" },
  { id: 2, title: "DeFi Yield Farming: A Beginner's Guide", excerpt: "Decentralized finance offers opportunities for generating passive income through yield farming.", date: "June 10, 2024", category: "Education", readTime: "12 min read" },
  { id: 3, title: "Institutional Adoption: Why Major Banks Are Entering Crypto", excerpt: "From BlackRock to Fidelity, traditional financial institutions are increasingly embracing cryptocurrency.", date: "June 5, 2024", category: "Industry News", readTime: "6 min read" },
  { id: 4, title: "Risk Management Strategies for Volatile Markets", excerpt: "Cryptocurrency markets are known for their volatility. Discover proven strategies to protect your capital.", date: "May 28, 2024", category: "Trading", readTime: "10 min read" },
  { id: 5, title: "Layer 2 Solutions: The Future of Ethereum Scaling", excerpt: "Layer 2 solutions are transforming how we interact with Ethereum.", date: "May 20, 2024", category: "Technology", readTime: "9 min read" },
  { id: 6, title: "Portfolio Diversification in the Crypto Market", excerpt: "How to build a resilient cryptocurrency portfolio that can weather market cycles.", date: "May 15, 2024", category: "Strategy", readTime: "7 min read" },
];

export default function BlogPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const handleSubscribe = (e: React.FormEvent) => { e.preventDefault(); setSubscribed(true); setEmail(""); setTimeout(() => setSubscribed(false), 3000); };

  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">MARKET INSIGHTS</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Trade Hub <span className="text-gradient">Blog</span></h1>
            <p className="text-xl text-[#94a3b8]">Expert analysis, market insights, and investment strategies.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              {blogPosts.map((post, i) => (
                <motion.article key={post.id} className="card p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                  <div className="flex items-center gap-4 mb-4 text-sm text-[#94a3b8]">
                    <span className="px-3 py-1 bg-[#3b82f6]/10 text-[#3b82f6] rounded-full font-semibold">{post.category}</span>
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{post.readTime}</span>
                  </div>
                  <h2 className="text-2xl font-bold mb-4 hover:text-[#3b82f6] transition-colors cursor-pointer">{post.title}</h2>
                  <p className="text-[#94a3b8] mb-4">{post.excerpt}</p>
                  <button className="text-[#3b82f6] font-semibold hover:underline">Read More →</button>
                </motion.article>
              ))}
            </div>

            <div className="space-y-8">
              <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <h3 className="text-xl font-bold mb-4">Subscribe to Updates</h3>
                <p className="text-[#94a3b8] text-sm mb-4">Get weekly market analysis delivered to your inbox.</p>
                {subscribed ? (<div className="text-center py-4"><TrendingUp className="w-8 h-8 text-[#10b981] mx-auto mb-2" /><p className="text-[#10b981] font-semibold">Subscribed!</p></div>) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]" placeholder="Your email" />
                    <button type="submit" className="w-full py-3 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold">Subscribe</button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}