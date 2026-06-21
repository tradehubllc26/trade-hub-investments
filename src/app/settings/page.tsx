"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Shield, 
  Bell, 
  Key,
  Camera,
  CheckCircle,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Eye,
  EyeOff,
  Save
} from "lucide-react";

type Tab = "profile" | "security" | "notifications" | "api";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  // Mock user data - in production, fetch from Supabase
  const [profile, setProfile] = useState({
    firstName: "Alex",
    lastName: "Johnson",
    email: "alex.johnson@example.com",
    phone: "+1 (555) 123-4567",
    avatar: null as string | null,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const [notifications, setNotifications] = useState({
    emailDeposits: true,
    emailWithdrawals: true,
    emailInvestments: true,
    emailReports: true,
    smsDeposits: false,
    smsWithdrawals: true,
    pushNotifications: true,
  });

  const tabs = [
    { id: "profile" as Tab, label: "Profile", icon: User },
    { id: "security" as Tab, label: "Security", icon: Shield },
    { id: "notifications" as Tab, label: "Notifications", icon: Bell },
    { id: "api" as Tab, label: "API Keys", icon: Key },
  ];

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (passwords.newPassword !== passwords.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (passwords.newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    setSaved(true);
    setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    setTimeout(() => setSaved(false), 3000);
  };

  const handleNotificationChange = async (key: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    setSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#13131a] to-[#0a0a0f]">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="w-10 h-10 rounded-xl bg-[#1a1a24] flex items-center justify-center hover:bg-[#6366f1]/20 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-black">Account Settings</h1>
              <p className="text-[#94a3b8]">Manage your profile and preferences</p>
            </div>
          </div>
          {saved && (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-[#10b981]"
            >
              <CheckCircle className="w-5 h-5" />
              <span className="font-semibold">Saved</span>
            </motion.div>
          )}
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card p-4">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === tab.id
                        ? 'bg-[#3b82f6]/10 text-[#3b82f6]'
                        : 'hover:bg-[#6366f1]/10 text-[#94a3b8] hover:text-white'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span className="font-semibold">{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {error && (
              <div className="card p-4 mb-6 bg-[#ef4444]/10 border border-[#ef4444]/20 text-[#ef4444] flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === "profile" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="card p-6">
                  <h2 className="text-xl font-bold mb-6">Profile Information</h2>
                  <form onSubmit={handleProfileSave} className="space-y-6">
                    {/* Avatar */}
                    <div className="flex items-center gap-6 pb-6 border-b border-[#6366f1]/10">
                      <div className="relative">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center text-3xl font-black">
                          {profile.firstName[0]}{profile.lastName[0]}
                        </div>
                        <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#3b82f6] flex items-center justify-center hover:bg-[#2563eb] transition-colors">
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      <div>
                        <h3 className="font-bold">Profile Photo</h3>
                        <p className="text-sm text-[#94a3b8]">JPG, PNG or GIF. Max 2MB</p>
                      </div>
                    </div>

                    {/* Name Fields */}
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">First Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                          <input
                            type="text"
                            value={profile.firstName}
                            onChange={(e) => setProfile({...profile, firstName: e.target.value})}
                            className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Last Name</label>
                        <input
                          type="text"
                          value={profile.lastName}
                          onChange={(e) => setProfile({...profile, lastName: e.target.value})}
                          className="w-full px-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <input
                          type="email"
                          value={profile.email}
                          onChange={(e) => setProfile({...profile, email: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold mb-2">Phone Number</label>
                      <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <input
                          type="tel"
                          value={profile.phone}
                          onChange={(e) => setProfile({...profile, phone: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                      Save Changes
                    </button>
                  </form>
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === "security" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="card p-6">
                  <h2 className="text-xl font-bold mb-6">Change Password</h2>
                  <form onSubmit={handlePasswordChange} className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Current Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <input
                          type={showPasswords.current ? "text" : "password"}
                          value={passwords.currentPassword}
                          onChange={(e) => setPasswords({...passwords, currentPassword: e.target.value})}
                          className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswords({...showPasswords, current: !showPasswords.current})}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
                        >
                          {showPasswords.current ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <input
                          type={showPasswords.new ? "text" : "password"}
                          value={passwords.newPassword}
                          onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                          className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswords({...showPasswords, new: !showPasswords.new})}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
                        >
                          {showPasswords.new ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Confirm New Password</label>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#94a3b8]" />
                        <input
                          type={showPasswords.confirm ? "text" : "password"}
                          value={passwords.confirmPassword}
                          onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                          className="w-full pl-12 pr-12 py-3 bg-[#0a0a0f] border border-[#6366f1]/20 rounded-xl text-white focus:outline-none focus:border-[#3b82f6]"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPasswords({...showPasswords, confirm: !showPasswords.confirm})}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-[#94a3b8] hover:text-white"
                        >
                          {showPasswords.confirm ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={saving}
                      className="w-full py-4 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-bold hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Lock className="w-5 h-5" />}
                      Update Password
                    </button>
                  </form>
                </div>

                {/* Two-Factor Authentication */}
                <div className="card p-6 mt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold">Two-Factor Authentication</h3>
                      <p className="text-sm text-[#94a3b8]">Add an extra layer of security to your account</p>
                    </div>
                    <button className="px-6 py-3 bg-[#10b981]/10 text-[#10b981] rounded-xl font-semibold hover:bg-[#10b981]/20 transition-colors">
                      Enabled
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="card p-6">
                  <h2 className="text-xl font-bold mb-6">Email Notifications</h2>
                  <div className="space-y-4">
                    {[
                      { key: "emailDeposits", label: "Deposit confirmations", description: "When your deposits are processed" },
                      { key: "emailWithdrawals", label: "Withdrawal updates", description: "When your withdrawals are processed" },
                      { key: "emailInvestments", label: "Investment updates", description: "When your investments generate returns" },
                      { key: "emailReports", label: "Weekly reports", description: "Summary of your account activity" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-xl">
                        <div>
                          <h4 className="font-semibold">{item.label}</h4>
                          <p className="text-sm text-[#94a3b8]">{item.description}</p>
                        </div>
                        <button
                          onClick={() => handleNotificationChange(item.key as keyof typeof notifications)}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            notifications[item.key as keyof typeof notifications] ? 'bg-[#10b981]' : 'bg-[#6366f1]/30'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                            notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card p-6 mt-6">
                  <h2 className="text-xl font-bold mb-6">SMS Notifications</h2>
                  <div className="space-y-4">
                    {[
                      { key: "smsDeposits", label: "Deposit alerts", description: "SMS for deposit confirmations" },
                      { key: "smsWithdrawals", label: "Withdrawal alerts", description: "SMS for withdrawal updates" },
                    ].map((item) => (
                      <div key={item.key} className="flex items-center justify-between p-4 bg-[#0a0a0f] rounded-xl">
                        <div>
                          <h4 className="font-semibold">{item.label}</h4>
                          <p className="text-sm text-[#94a3b8]">{item.description}</p>
                        </div>
                        <button
                          onClick={() => handleNotificationChange(item.key as keyof typeof notifications)}
                          className={`w-12 h-6 rounded-full transition-colors ${
                            notifications[item.key as keyof typeof notifications] ? 'bg-[#10b981]' : 'bg-[#6366f1]/30'
                          }`}
                        >
                          <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                            notifications[item.key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* API Keys Tab */}
            {activeTab === "api" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-xl font-bold">API Keys</h2>
                      <p className="text-sm text-[#94a3b8]">Manage your API keys for programmatic access</p>
                    </div>
                    <button className="px-6 py-3 bg-[#3b82f6] rounded-xl font-semibold hover:bg-[#2563eb] transition-colors">
                      Generate New Key
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-[#0a0a0f] rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-sm text-[#94a3b8]">sk_live_xxxxxxxxxxxxxxxxxxxx</span>
                        <span className="px-3 py-1 bg-[#10b981]/10 text-[#10b981] text-xs font-semibold rounded-full">Active</span>
                      </div>
                      <p className="text-xs text-[#94a3b8]">Created: Jan 15, 2024 • Last used: 2 hours ago</p>
                    </div>

                    <div className="p-4 bg-[#0a0a0f] rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-mono text-sm text-[#94a3b8]">sk_test_xxxxxxxxxxxxxxxxxxxx</span>
                        <span className="px-3 py-1 bg-[#f59e0b]/10 text-[#f59e0b] text-xs font-semibold rounded-full">Test</span>
                      </div>
                      <p className="text-xs text-[#94a3b8]">Created: Dec 10, 2023 • Last used: 5 days ago</p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-[#f59e0b] mt-0.5" />
                      <div>
                        <p className="font-semibold text-[#f59e0b]">Keep your keys secure</p>
                        <p className="text-sm text-[#94a3b8]">Never share your API keys or commit them to version control. Use environment variables instead.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
