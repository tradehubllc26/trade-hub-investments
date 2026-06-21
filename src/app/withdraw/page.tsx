"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Wallet, 
  ArrowUpRight, 
  Clock, 
  AlertCircle, 
  CheckCircle, 
  Loader2,
  Shield,
  Copy,
  ArrowRight
} from "lucide-react";

const withdrawalMethods = [
  { id: "bank", name: "Bank Transfer", icon: Wallet, description: "Direct to your bank account", fee: "1%", minAmount: 100 },
  { id: "crypto", name: "Cryptocurrency", icon: ArrowUpRight, description: "BTC, ETH, USDT", fee: "0.5%", minAmount: 50 },
];

const cryptoOptions = [
  { id: "btc", name: "Bitcoin", symbol: "BTC" },
  { id: "eth", name: "Ethereum", symbol: "ETH" },
  { id: "usdt", name: "Tether", symbol: "USDT" },
];

export default function WithdrawPage() {
  const [selectedMethod, setSelectedMethod] = useState<string>("bank");
  const [selectedCrypto, setSelectedCrypto] = useState<string>("btc");
  const [amount, setAmount] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [step, setStep] = useState<"form" | "processing" | "success">("form");
  const [error, setError] = useState("");

  // Mock balance - in production, fetch from Supabase
  const mockBalance = 15420.50;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const amountNum = parseFloat(amount);
    if (amountNum > mockBalance) {
      setError("Insufficient balance");
      return;
    }

    const minAmount = selectedMethod === "bank" ? 100 : 50;
    if (amountNum < minAmount) {
      setError(`Minimum withdrawal is $${minAmount}`);
      return;
    }

    if (selectedMethod === "crypto" && !walletAddress) {
      setError("Please enter your wallet address");
      return;
    }

    setStep("processing");
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStep("success");
  };

  const fee = selectedMethod === "bank" ? parseFloat(amount || "0") * 0.01 : parseFloat(amount || "0") * 0.005;
  const finalAmount = parseFloat(amount || "0") - fee;

  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div 
          className="w-full max-w-lg text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-[#10b981] to-[#059669] flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          <h1 className="text-3xl font-black mb-4">Withdrawal Submitted!</h1>
          <p className="text-[#94a3b8] mb-8">
            Your withdrawal of <span className="text-white font-bold">${finalAmount.toFixed(2)}</span> is being processed.
          </p>
          
          <div className="bg-[#1a1a24] rounded-2xl p-6 mb-8 text-left">
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Amount</span>
                <span className="font-bold">${parseFloat(amount).toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#94a3b8]">Fee</span>
                <span className="text-[#ef4444]">-${fee.toFixed(2)}</span>
              </div>
              <div className="border-t border-[#6366f1]/10 pt-3 flex justify-between">
                <span className="font-bold">Final Amount</span>
                <span className="font-bold text-[#10b981]">${finalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl p-4 mb-8 text-left">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#f59e0b] mt-0.5" />
              <div className="text-sm">
                <p className="font-semibold text-[#f59e0b] mb-1">Processing Time</p>
                <p className="text-[#94a3b8]">
                  {selectedMethod === "bank" 
                    ? "Bank transfers typically arrive within 1-3 business days."
                    : "Cryptocurrency withdrawals are processed within 30 minutes."
                  }
                </p>
              </div>
            </div>
          </div>

          <Link 
            href="/dashboard" 
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-[#3b82f6]/30 transition-all"
          >
            Back to Dashboard <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    );
  }

  if (step === "processing") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Loader2 className="w-16 h-16 text-[#3b82f6] mx-auto mb-4 animate-spin" />
          <h2 className="text-2xl font-bold mb-2 text-center">Processing Withdrawal...</h2>
          <p className="text-[#94a3b8] text-center">Please don't close this page</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
      <motion.div 
        className="w-full max-w-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
          </Link>
          <h1 className="text-3xl font-black mb-2">Withdraw Funds</h1>
          <p className="text-[#94a3b8]">Available balance: <span className="text-[#10b981] font-bold">${mockBalance.toLocaleString()}</span></p>
        </div>

        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-xl text-[#ef4444] text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            {/* Method Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3">Withdrawal Method</label>
              <div className="grid grid-cols-2 gap-4">
                {withdrawalMethods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => setSelectedMethod(method.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      selectedMethod === method.id
                        ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                        : 'border-[#6366f1]/20 bg-[#0a0a0f] hover:border-[#6366f1]/40'
                    }`}
                  >
                    <method.icon className="w-6 h-6 text-[#3b82f6] mb-2" />
                    <div className="font-bold">{method.name}</div>
                    <div className="text-xs text-[#94a3b8]">{method.fee} fee • Min ${method.minAmount}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Crypto Selection (if crypto selected) */}
            {selectedMethod === "crypto" && (
              <div>
                <label className="block text-sm font-semibold mb-3">Cryptocurrency</label>
                <div className="grid grid-cols-3 gap-3">
                  {cryptoOptions.map((crypto) => (
                    <button
                      key={crypto.id}
                      type="button"
                      onClick={() => setSelectedCrypto(crypto.id)}
                      className={`p-4 rounded-xl border transition-all ${
                        selectedCrypto === crypto.id
                          ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                          : 'border-[#6366f1]/20 bg-[#0a0a0f] hover:border-[#6366f1]/40'
                      }`}
                    >
                      <div className="text-2xl mb-1">{crypto.id === 'btc' ? '₿' : crypto.id === 'eth' ? 'Ξ' : 'Ⓢ'}</div>
                      <div className="font-bold text-sm">{crypto.symbol}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Wallet Address (if crypto selected) */}
            {selectedMethod === "crypto" && (
              <div>
                <label className="block text-sm font-semibold mb-3">Wallet Address</label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="w-full px-4 py-4 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                  placeholder={selectedCrypto === "btc" ? "bc1q..." : selectedCrypto === "eth" ? "0x..." : "TX..."}
                  required={selectedMethod === "crypto"}
                />
              </div>
            )}

            {/* Amount */}
            <div>
              <label className="block text-sm font-semibold mb-3">Amount</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]">$</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full pl-10 pr-4 py-4 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white text-xl font-bold focus:outline-none focus:border-[#3b82f6]"
                  placeholder="0.00"
                  min="50"
                  required
                />
              </div>
            </div>

            {/* Summary */}
            {amount && parseFloat(amount) > 0 && (
              <div className="bg-[#0a0a0f] rounded-xl p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94a3b8]">Withdrawal Amount</span>
                  <span className="font-bold">${parseFloat(amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#94a3b8]">Fee ({selectedMethod === "bank" ? "1%" : "0.5%"})</span>
                  <span className="text-[#ef4444]">-${fee.toFixed(2)}</span>
                </div>
                <div className="border-t border-[#6366f1]/10 pt-2 flex justify-between">
                  <span className="font-bold">You'll Receive</span>
                  <span className="font-bold text-[#10b981]">${finalAmount.toFixed(2)}</span>
                </div>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2"
            >
              Submit Withdrawal <ArrowUpRight className="w-5 h-5" />
            </button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-[#94a3b8]">
            <Shield className="w-4 h-4 text-[#10b981]" />
            <span>All withdrawals are secured with 2FA</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
