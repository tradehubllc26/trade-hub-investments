"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, HelpCircle, Shield, TrendingUp, Wallet, FileText } from "lucide-react";

const faqs = [
  { category: "Getting Started", icon: HelpCircle, questions: [
    { q: "How do I start investing with Trade Hub?", a: "Simply fill out the consultation form on our Contact page or message us via WhatsApp. Our investment specialists will guide you through the onboarding process, help you choose the right portfolio plan, and get you started within 24 hours." },
    { q: "What is the minimum investment amount?", a: "Our Bronze Portfolio starts at $1,000 per month. We offer flexible plans to accommodate different investment levels and goals. Higher-tier portfolios unlock more advanced strategies and personalized services." },
    { q: "How long does it take to see returns?", a: "Most clients see positive returns within the first 3-6 months. However, cryptocurrency markets are volatile, and actual results depend on market conditions, your chosen portfolio tier, and investment timeline." },
  ]},
  { category: "Security & Safety", icon: Shield, questions: [
    { q: "How are my funds protected?", a: "We use multi-signature cold storage, institutional-grade encryption, and 2FA authentication. Client funds are segregated and held in secure custody with regular third-party audits." },
    { q: "Is Trade Hub regulated?", a: "We comply with applicable financial regulations and maintain strict KYC/AML policies. Our team includes compliance experts who ensure all operations meet regulatory requirements." },
    { q: "What happens if there's a security breach?", a: "We maintain comprehensive insurance coverage for client assets. In the unlikely event of a security incident, our dedicated response team will immediately notify affected clients and implement recovery measures." },
  ]},
  { category: "Investment Strategies", icon: TrendingUp, questions: [
    { q: "What investment strategies do you use?", a: "Our strategies combine technical analysis, fundamental research, and algorithmic trading. We use portfolio diversification, risk-adjusted position sizing, and systematic rebalancing to maximize returns while managing downside risk." },
    { q: "Can I customize my investment strategy?", a: "Yes, Gold and Platinum portfolio clients receive personalized strategies tailored to their risk tolerance, investment goals, and timeline. Our team works with you to optimize your portfolio." },
    { q: "How often is my portfolio rebalanced?", a: "Rebalancing frequency depends on your portfolio tier: Bronze (monthly), Gold (weekly), Platinum (daily). We also perform tactical adjustments based on market conditions." },
  ]},
  { category: "Withdrawals & Fees", icon: Wallet, questions: [
    { q: "How do I withdraw my funds?", a: "Withdrawals can be requested through your client dashboard or by contacting your account manager. Standard withdrawals are processed within 3-5 business days. Platinum clients receive priority processing." },
    { q: "What are the fees?", a: "Our fee structure is based on your selected portfolio plan. All fees are clearly disclosed before you commit. There are no hidden charges or surprise fees." },
    { q: "Are there any lock-in periods?", a: "There are no lock-in periods for any of our plans. You can adjust or cancel your investment at any time. However, we recommend a minimum 12-month commitment to achieve optimal results." },
  ]},
  { category: "Legal & Compliance", icon: FileText, questions: [
    { q: "Is cryptocurrency investment legal?", a: "Cryptocurrency is legal in most countries, including the US, UK, EU, and many others. We operate in compliance with local regulations and recommend consulting with a financial advisor for your specific jurisdiction." },
    { q: "Do I need to pay taxes on my returns?", a: "Tax implications vary by country and individual circumstances. We provide detailed performance reports that can assist your tax planning. We recommend consulting with a tax professional for personalized advice." },
    { q: "What is your refund policy?", a: "We offer a Wealth Growth Guarantee: if our recommended portfolio doesn't generate positive returns within 12 months, we'll refund your fees and continue managing your account at no charge until profitability is achieved." },
  ]},
];

export default function FAQPage() {
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">FAQ</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Frequently Asked <span className="text-gradient">Questions</span></h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">Find answers to common questions about our investment services, security, and processes.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          {faqs.map((section, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center"><section.icon className="w-5 h-5 text-white" /></div>
                <h2 className="text-2xl font-bold">{section.category}</h2>
              </div>
              <div className="space-y-3">
                {section.questions.map((item, j) => {
                  const id = `${i}-${j}`;
                  return (
                    <div key={j} className="card overflow-hidden">
                      <button onClick={() => setOpenQuestion(openQuestion === id ? null : id)} className="w-full p-6 text-left flex items-center justify-between gap-4">
                        <span className="font-semibold">{item.q}</span>
                        <ChevronDown className={`w-5 h-5 text-[#3b82f6] flex-shrink-0 transition-transform ${openQuestion === id ? 'rotate-180' : ''}`} />
                      </button>
                      {openQuestion === id && <div className="px-6 pb-6 text-[#94a3b8]">{item.a}</div>}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}