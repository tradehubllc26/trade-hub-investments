"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Wallet, 
  CreditCard, 
  Bitcoin, 
  ArrowRight, 
  CheckCircle, 
  Loader2,
  Shield,
  Clock,
  TrendingUp,
  Copy,
  ExternalLink
} from "lucide-react";

const depositMethods = [
  { id: "bank", name: "Bank Transfer", icon: CreditCard, description: "Direct bank transfer", minAmount: 100 },
  { id: "crypto", name: "Cryptocurrency", icon: Bitcoin, description: "BTC, ETH, USDT accepted", minAmount: 50 },
  { id: "card", name: "Debit/Credit Card", icon: Wallet, description: "Visa, Mastercard", minAmount: 25 },
];

const cryptoOptions = [
  { id: "btc", name: "Bitcoin", symbol: "BTC", address: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh" },
  { id: "eth", name: "Ethereum", symbol: "ETH", address: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F" },
  { id: "usdt", name: "Tether", symbol: "USDT", address: "0xdAC17F958D2ee523a2206206994597C13D831ec7" },
];

export default function DepositPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [selectedCrypto, setSelectedCrypto] = useState<string>("btc");
  const [amount, setAmount] = useState("");
  const [step, setStep] = useState<"select" | "details" | "processing" | "success">("select");
  const [copied, setCopied] = useState(false);

  const handleMethodSelect = (methodId: string) => {
    setSelectedMethod(methodId);
    setStep("details");
  };

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;

    setStep("processing");
    
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStep("success");
  };

  const selectedMethodData = depositMethods.find(m => m.id === selectedMethod);
  const selectedCryptoData = cryptoOptions.find(c => c.id === selectedCrypto);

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
          <h1 className="text-3xl font-black mb-4">Deposit Submitted!</h1>
          <p className="text-[#94a3b8] mb-8">
            Your deposit of <span className="text-white font-bold">${amount}</span> has been submitted for review.
            <br />Funds will be credited once confirmed.
          </p>
          
          <div className="bg-[#1a1a24] rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-bold mb-4">What happens next?</h3>
            <ul className="space-y-3 text-sm text-[#94a3b8]">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#f59e0b]/20 text-[#f59e0b] flex items-center justify-center text-xs font-bold">1</div>
                Our team reviews your deposit (1-2 hours)
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#3b82f6]/20 text-[#3b82f6] flex items-center justify-center text-xs font-bold">2</div>
                Confirmation sent to your email
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#10b981]/20 text-[#10b981] flex items-center justify-center text-xs font-bold">3</div>
                Funds credited to your account
              </li>
            </ul>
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
          <h2 className="text-2xl font-bold mb-2 text-center">Processing Your Deposit...</h2>
          <p className="text-[#94a3b8] text-center">Please wait while we confirm your transaction</p>
        </motion.div>
      </div>
    );
  }

  if (step === "details" && selectedMethod === "crypto") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div 
          className="w-full max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
            </Link>
            <h1 className="text-3xl font-black mb-2">Deposit Cryptocurrency</h1>
            <p className="text-[#94a3b8]">Send crypto to your wallet address</p>
          </div>

          <div className="card p-8">
            {/* Crypto Selection */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Select Cryptocurrency</label>
              <div className="grid grid-cols-3 gap-3">
                {cryptoOptions.map((crypto) => (
                  <button
                    key={crypto.id}
                    onClick={() => setSelectedCrypto(crypto.id)}
                    className={`p-4 rounded-xl border transition-all ${
                      selectedCrypto === crypto.id
                        ? 'border-[#3b82f6] bg-[#3b82f6]/10'
                        : 'border-[#6366f1]/20 bg-[#0a0a0f] hover:border-[#6366f1]/40'
                    }`}
                  >
                    <div className="text-2xl mb-1">{crypto.id === 'btc' ? '₿' : crypto.id === 'eth' ? 'Ξ' : 'Ⓢ'}</div>
                    <div className="font-bold">{crypto.symbol}</div>
                    <div className="text-xs text-[#94a3b8]">{crypto.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Input */}
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3">Amount to Deposit</label>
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
                <p className="text-xs text-[#94a3b8] mt-2">Minimum deposit: $50</p>
              </div>

              {/* Wallet Address */}
              <div className="bg-[#0a0a0f] rounded-xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-[#10b981]" />
                  <span className="text-sm font-semibold text-[#10b981]">Your Deposit Address</span>
                </div>
                <div className="bg-[#1a1a24] rounded-lg p-4 break-all font-mono text-sm text-[#94a3b8]">
                  {selectedCryptoData?.address}
                </div>
                <button
                  onClick={() => handleCopyAddress(selectedCryptoData?.address || '')}
                  className="mt-3 flex items-center gap-2 text-[#3b82f6] hover:text-[#60a5fa] transition-colors"
                >
                  <Copy className="w-4 h-4" />
                  {copied ? 'Copied!' : 'Copy Address'}
                </button>
              </div>

              {/* Info Box */}
              <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#f59e0b] mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#f59e0b] mb-1">Important</p>
                    <p className="text-[#94a3b8]">
                      Send only {selectedCryptoData?.symbol} to this address. Deposits require 3 confirmations before crediting.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2"
              >
                I've Sent the Deposit <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <button
              onClick={() => setStep("select")}
              className="w-full mt-4 py-3 border border-[#6366f1]/20 rounded-xl font-semibold hover:bg-[#6366f1]/10 transition-all"
            >
              Back to Payment Methods
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  if (step === "details" && selectedMethod === "bank") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
        <motion.div 
          className="w-full max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
            </Link>
            <h1 className="text-3xl font-black mb-2">Bank Transfer Details</h1>
            <p className="text-[#94a3b8]">Use these details to make your transfer</p>
          </div>

          <div className="card p-8">
            <div className="bg-[#0a0a0f] rounded-xl p-6 mb-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-[#6366f1]/10">
                  <span className="text-[#94a3b8]">Bank Name</span>
                  <span className="font-bold">Chase Bank</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-[#6366f1]/10">
                  <span className="text-[#94a3b8]">Account Name</span>
                  <span className="font-bold">Trade Hub Investments Ltd</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-[#6366f1]/10">
                  <span className="text-[#94a3b8]">Account Number</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">123456789</span>
                    <button onClick={() => handleCopyAddress('123456789')} className="text-[#3b82f6] hover:text-[#60a5fa]">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-[#6366f1]/10">
                  <span className="text-[#94a3b8]">Routing Number</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold">021000021</span>
                    <button onClick={() => handleCopyAddress('021000021')} className="text-[#3b82f6] hover:text-[#60a5fa]">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#94a3b8]">SWIFT/BIC</span>
                  <span className="font-bold">CHASUS33</span>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-3">Amount to Deposit</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]">$</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-4 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white text-xl font-bold focus:outline-none focus:border-[#3b82f6]"
                    placeholder="0.00"
                    min="100"
                    required
                  />
                </div>
                <p className="text-xs text-[#94a3b8] mt-2">Minimum deposit: $100</p>
              </div>

              <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl p-4 mb-6">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#f59e0b] mt-0.5" />
                  <div className="text-sm">
                    <p className="font-semibold text-[#f59e0b] mb-1">Processing Time</p>
                    <p className="text-[#94a3b8]">
                      Bank transfers typically take 1-3 business days to process.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2"
              >
                I've Made the Transfer <ArrowRight className="w-5 h-5" />
              </button>
            </form>

            <button
              onClick={() => setStep("select")}
              className="w-full mt-4 py-3 border border-[#6366f1]/20 rounded-xl font-semibold hover:bg-[#6366f1]/10 transition-all"
            >
              Back to Payment Methods
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Default: Method Selection
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
      <motion.div 
        className="w-full max-w-3xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black text-lg">TH</div>
          </Link>
          <h1 className="text-3xl font-black mb-2">Deposit Funds</h1>
          <p className="text-[#94a3b8]">Choose your preferred payment method</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {depositMethods.map((method, index) => (
            <motion.button
              key={method.id}
              onClick={() => handleMethodSelect(method.id)}
              className="card p-6 hover:border-[#3b82f6] transition-all group text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3b82f6]/20 to-[#06b6d4]/20 flex items-center justify-center mb-4 group-hover:from-[#3b82f6]/30 group-hover:to-[#06b6d4]/30 transition-all">
                <method.icon className="w-7 h-7 text-[#3b82f6]" />
              </div>
              <h3 className="text-xl font-bold mb-2">{method.name}</h3>
              <p className="text-[#94a3b8] text-sm mb-4">{method.description}</p>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp className="w-4 h-4 text-[#10b981]" />
                <span className="text-[#10b981]">Min ${method.minAmount}</span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-[#3b82f6] font-semibold text-sm group-hover:gap-3 transition-all">
                Continue <ArrowRight className="w-4 h-4" />
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-center gap-6 text-sm text-[#94a3b8]">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#10b981]" />
            <span>256-bit SSL Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#3b82f6]" />
            <span>24/7 Support</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
