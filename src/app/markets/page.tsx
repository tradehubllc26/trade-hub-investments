"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, RefreshCw, BarChart3, PieChart, Activity } from "lucide-react";

const TOP_CRYPTOS = [
  { id: "bitcoin", name: "Bitcoin", symbol: "BTC" },
  { id: "ethereum", name: "Ethereum", symbol: "ETH" },
  { id: "binancecoin", name: "BNB", symbol: "BNB" },
  { id: "ripple", name: "XRP", symbol: "XRP" },
  { id: "solana", name: "Solana", symbol: "SOL" },
  { id: "dogecoin", name: "Dogecoin", symbol: "DOGE" },
  { id: "cardano", name: "Cardano", symbol: "ADA" },
  { id: "polkadot", name: "Polkadot", symbol: "DOT" },
  { id: "avalanche-2", name: "Avalanche", symbol: "AVAX" },
  { id: "shiba-inu", name: "Shiba Inu", symbol: "SHIB" },
];

export default function MarketsPage() {
  const [cryptoData, setCryptoData] = useState<any[]>([]);
  const [globalData, setGlobalData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [activePeriod, setActivePeriod] = useState<"24h" | "7d" | "30d">("24h");

  const fetchData = async () => {
    setLoading(true);
    try {
      const ids = TOP_CRYPTOS.map(c => c.id).join(",");
      const response = await fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${ids}&order=market_cap_desc&per_page=10&sparkline=false&price_change_percentage=24h,7d,30d`);
      const data = await response.json();
      setCryptoData(data);
      const globalResponse = await fetch("https://api.coingecko.com/api/v3/global");
      const globalResult = await globalResponse.json();
      setGlobalData(globalResult.data);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Error fetching data:", error);
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); const interval = setInterval(fetchData, 30000); return () => clearInterval(interval); }, []);

  const formatCurrency = (value: number) => {
    if (value >= 1e12) return "$" + (value / 1e12).toFixed(2) + "T";
    if (value >= 1e9) return "$" + (value / 1e9).toFixed(2) + "B";
    return "$" + value.toLocaleString();
  };

  const getChangePercent = (crypto: any) => {
    if (activePeriod === "24h") return crypto.price_change_percentage_24h;
    if (activePeriod === "7d") return crypto.price_change_percentage_7d_in_currency;
    return crypto.price_change_percentage_30d_in_currency;
  };

  return (
    <div className="min-h-screen">
      <section className="py-24 px-4 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-block px-4 py-1.5 bg-[#3b82f6]/10 text-[#3b82f6] text-sm font-semibold rounded-full mb-6">LIVE MARKETS</span>
            <h1 className="text-4xl md:text-6xl font-black mb-6">Cryptocurrency <span className="text-gradient">Market Intelligence</span></h1>
            <p className="text-xl text-[#94a3b8] max-w-2xl mx-auto">Real-time data and insights for the top 10 cryptocurrencies.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4 bg-[#13131a]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Total Market Cap", value: globalData ? formatCurrency(globalData.total_market_cap.usd) : "Loading...", icon: PieChart, change: globalData?.market_cap_change_percentage_24h_usd },
              { label: "Bitcoin Dominance", value: globalData ? globalData.market_cap_percentage.btc.toFixed(1) + "%" : "Loading...", icon: BarChart3 },
              { label: "Active Cryptocurrencies", value: globalData ? globalData.active_cryptocurrencies.toLocaleString() + "+" : "Loading...", icon: Activity },
              { label: "Last Updated", value: lastUpdated || "Loading...", icon: RefreshCw },
            ].map((stat, i) => (
              <motion.div key={i} className="card p-6 text-center" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
                <stat.icon className="w-8 h-8 text-[#3b82f6] mx-auto mb-3" />
                <div className="text-2xl font-black mb-1">{stat.value}</div>
                <div className="text-sm text-[#94a3b8]">{stat.label}</div>
                {stat.change !== undefined && stat.change !== null && <div className={`text-sm font-semibold mt-2 ${stat.change >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}>{stat.change >= 0 ? "+" : ""}{stat.change.toFixed(2)}%</div>}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Top 10 Cryptocurrencies</h2>
            <div className="flex gap-2">
              {(["24h", "7d", "30d"] as const).map((period) => (
                <button key={period} onClick={() => setActivePeriod(period)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activePeriod === period ? "bg-[#3b82f6] text-white" : "bg-[#1a1a24] text-[#94a3b8] hover:text-white"}`}>{period.toUpperCase()}</button>
              ))}
            </div>
          </div>

          {loading && !cryptoData.length ? (
            <div className="card p-12 text-center"><RefreshCw className="w-12 h-12 text-[#3b82f6] mx-auto animate-spin" /><p className="text-[#94a3b8] mt-4">Loading market data...</p></div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {cryptoData.map((crypto, i) => {
                const cryptoInfo = TOP_CRYPTOS.find(c => c.id === crypto.id);
                const change = getChangePercent(crypto);
                const isPositive = change >= 0;
                return (
                  <motion.div key={crypto.id} className="card p-6" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.05 }}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-bold">{cryptoInfo?.symbol[0]}</div>
                        <div><h3 className="font-bold text-lg">{cryptoInfo?.name}</h3><p className="text-[#94a3b8] text-sm">{cryptoInfo?.symbol}</p></div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black">${crypto.current_price.toLocaleString()}</div>
                        <div className={`text-sm font-semibold flex items-center justify-end gap-1 ${isPositive ? "text-[#10b981]" : "text-[#ef4444]"}`}>
                          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}{isPositive ? "+" : ""}{change?.toFixed(2) || 0}%
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#6366f1]/10">
                      <div><div className="text-xs text-[#94a3b8]">Market Cap</div><div className="font-semibold">{formatCurrency(crypto.market_cap)}</div></div>
                      <div><div className="text-xs text-[#94a3b8]">Volume (24h)</div><div className="font-semibold">{formatCurrency(crypto.total_volume)}</div></div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}