"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { TrendingUp, Wallet, BarChart3, Activity, Bell, Settings, LogOut, RefreshCw, DollarSign, ArrowUpRight, ArrowDownRight, Plus, Minus, Zap } from "lucide-react";

const portfolioData = {
  totalValue: 127450.00,
  totalReturn: 18.7,
  monthlyReturn: 5.2,
  bestPerformer: { name: "Bitcoin", return: 12.4 },
  allocation: [
    { name: "Bitcoin", amount: 51000, percentage: 40, color: "#F7931A" },
    { name: "Ethereum", amount: 38200, percentage: 30, color: "#627EEA" },
    { name: "BNB", amount: 25500, percentage: 20, color: "#F3BA2F" },
    { name: "Solana", amount: 12750, percentage: 10, color: "#00FFA3" },
  ],
  recentActivity: [
    { type: "buy", asset: "Bitcoin", amount: 0.5, price: 67000, date: "2 hours ago" },
    { type: "sell", asset: "Ethereum", amount: 2.0, price: 3450, date: "5 hours ago" },
    { type: "buy", asset: "Solana", amount: 50, price: 145, date: "1 day ago" },
    { type: "dividend", asset: "BNB", amount: 15.5, price: 580, date: "2 days ago" },
  ],
  performance: [
    { month: "Jan", value: 98500 },
    { month: "Feb", value: 102300 },
    { month: "Mar", value: 108900 },
    { month: "Apr", value: 115200 },
    { month: "May", value: 121500 },
    { month: "Jun", value: 127450 },
  ],
};

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [notifications] = useState(3);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => { setTimeout(() => setLoading(false), 1000); }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#3b82f6]/30 border-t-[#3b82f6] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#94a3b8]">Loading your portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <header className="bg-[#13131a] border-b border-[#6366f1]/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black">TH</div>
            <span className="font-bold text-lg hidden sm:block">Trade Hub</span>
          </Link>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#94a3b8] hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ef4444] rounded-full text-xs font-bold flex items-center justify-center">{notifications}</span>
            </button>
            <Link href="/settings" className="p-2 text-[#94a3b8] hover:text-white transition-colors">
              <Settings className="w-6 h-6" />
            </Link>
            <Link href="/" className="p-2 text-[#94a3b8] hover:text-white transition-colors">
              <LogOut className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black mb-2">Welcome back, Investor</h1>
            <p className="text-[#94a3b8]">Here's your portfolio overview for today.</p>
          </div>
          <button 
            onClick={handleRefresh}
            className={`p-3 rounded-xl bg-[#1a1a24] hover:bg-[#252530] transition-all ${refreshing ? 'animate-spin' : ''}`}
          >
            <RefreshCw className={`w-5 h-5 ${refreshing ? 'text-[#3b82f6]' : 'text-[#94a3b8]'}`} />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "Total Value", value: `$${portfolioData.totalValue.toLocaleString()}`, change: "+18.7%", icon: Wallet },
            { label: "This Month", value: `+${portfolioData.monthlyReturn}%`, change: "vs last month", icon: BarChart3 },
            { label: "Best Performer", value: portfolioData.bestPerformer.name, change: `+${portfolioData.bestPerformer.return}%`, icon: TrendingUp },
            { label: "Active Assets", value: "4", change: "Cryptocurrencies", icon: Activity },
          ].map((stat, i) => (
            <motion.div key={i} className="card p-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#06b6d4]/20 flex items-center justify-center mb-3"><stat.icon className="w-5 h-5 text-[#3b82f6]" /></div>
              <div className="text-2xl font-black mb-1">{stat.value}</div>
              <div className="text-sm text-[#10b981]">{stat.change}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <h2 className="text-xl font-bold mb-6">Portfolio Performance</h2>
              <div className="h-64 flex items-end justify-between gap-2">
                {portfolioData.performance.map((point, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-gradient-to-t from-[#3b82f6] to-[#06b6d4] rounded-t-lg" style={{ height: `${(point.value / 130000) * 200}px` }} />
                    <span className="text-xs text-[#94a3b8]">{point.month}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <h2 className="text-xl font-bold mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {portfolioData.recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-[#1a1a24] rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activity.type === "buy" ? "bg-[#10b981]/20 text-[#10b981]" : activity.type === "sell" ? "bg-[#ef4444]/20 text-[#ef4444]" : "bg-[#3b82f6]/20 text-[#3b82f6]"}`}>
                        {activity.type === "buy" ? <ArrowDownRight className="w-5 h-5" /> : activity.type === "sell" ? <ArrowUpRight className="w-5 h-5" /> : <DollarSign className="w-5 h-5" />}
                      </div>
                      <div><div className="font-semibold">{activity.type === "buy" ? "Bought" : activity.type === "sell" ? "Sold" : "Dividend"} {activity.asset}</div><div className="text-sm text-[#94a3b8]">{activity.amount} @ ${activity.price.toLocaleString()}</div></div>
                    </div>
                    <div className="text-sm text-[#94a3b8]">{activity.date}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-8">
            <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <h2 className="text-xl font-bold mb-6">Asset Allocation</h2>
              <div className="space-y-4">
                {portfolioData.allocation.map((asset, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-2"><span className="font-semibold">{asset.name}</span><span className="text-[#94a3b8]">${asset.amount.toLocaleString()}</span></div>
                    <div className="h-3 bg-[#1a1a24] rounded-full overflow-hidden">
                      <motion.div className="h-full rounded-full" style={{ backgroundColor: asset.color }} initial={{ width: 0 }} animate={{ width: `${asset.percentage}%` }} transition={{ duration: 1, delay: i * 0.2 }} />
                    </div>
                    <div className="text-xs text-[#94a3b8] mt-1">{asset.percentage}%</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
              <h2 className="text-xl font-bold mb-6">Quick Actions</h2>
              <div className="space-y-3">
                <Link href="/deposit" className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#10b981]/30 transition-all">
                  <Plus className="w-5 h-5" /> Deposit Funds
                </Link>
                <Link href="/withdraw" className="w-full flex items-center justify-center gap-2 py-3 bg-[#1a1a24] rounded-xl font-semibold hover:bg-[#252530] transition-all">
                  <Minus className="w-5 h-5" /> Withdraw Funds
                </Link>
                <Link href="/onboarding" className="w-full flex items-center justify-center gap-2 py-3 bg-[#1a1a24] rounded-xl font-semibold hover:bg-[#252530] transition-all">
                  <Zap className="w-5 h-5" /> Upgrade Portfolio
                </Link>
              </div>
            </motion.div>

            <motion.div className="card p-8" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">Market Summary</h2>
                <Link href="/markets" className="text-sm text-[#3b82f6] hover:underline">View All</Link>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between"><span className="text-[#94a3b8]">BTC</span><span className="font-semibold">$67,245 <span className="text-[#10b981] text-sm">+2.3%</span></span></div>
                <div className="flex items-center justify-between"><span className="text-[#94a3b8]">ETH</span><span className="font-semibold">$3,458 <span className="text-[#10b981] text-sm">+1.8%</span></span></div>
                <div className="flex items-center justify-between"><span className="text-[#94a3b8]">BNB</span><span className="font-semibold">$582 <span className="text-[#ef4444] text-sm">-0.5%</span></span></div>
                <div className="flex items-center justify-between"><span className="text-[#94a3b8]">SOL</span><span className="font-semibold">$147 <span className="text-[#10b981] text-sm">+4.2%</span></span></div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}
