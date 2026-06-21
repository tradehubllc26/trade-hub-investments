"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Bell, Users, Eye, TrendingUp, Clock, CheckCircle, AlertCircle, Settings } from "lucide-react";

// Simulated registrations (in production, fetch from API/database)
const mockRegistrations = [
  { id: "1", name: "John Smith", email: "john@example.com", phone: "+1 555-0123", date: "2024-06-21 10:30 AM", status: "new" },
  { id: "2", name: "Sarah Johnson", email: "sarah@example.com", phone: "+44 7911 123456", date: "2024-06-21 09:15 AM", status: "contacted" },
  { id: "3", name: "Michael Chen", email: "michael@example.com", phone: "+1 555-0456", date: "2024-06-20 14:22 PM", status: "verified" },
];

export default function AdminNotificationsPage() {
  const [notifications, setNotifications] = useState(mockRegistrations);
  const [filter, setFilter] = useState<"all" | "new" | "contacted" | "verified">("all");
  const [selectedNotification, setSelectedNotification] = useState<typeof mockRegistrations[0] | null>(null);

  const filteredNotifications = filter === "all" 
    ? notifications 
    : notifications.filter(n => n.status === filter);

  const newCount = notifications.filter(n => n.status === "new").length;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "new":
        return <span className="px-3 py-1 bg-[#ef4444]/20 text-[#ef4444] rounded-full text-sm font-semibold">New</span>;
      case "contacted":
        return <span className="px-3 py-1 bg-[#f59e0b]/20 text-[#f59e0b] rounded-full text-sm font-semibold">Contacted</span>;
      case "verified":
        return <span className="px-3 py-1 bg-[#10b981]/20 text-[#10b981] rounded-full text-sm font-semibold">Verified</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <header className="bg-[#13131a] border-b border-[#6366f1]/10">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-black">TH</div>
            <span className="font-bold text-lg">Trade Hub Admin</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/dashboard" className="text-sm text-[#94a3b8] hover:text-white transition-colors">← Back to Dashboard</Link>
            <button className="p-2 text-[#94a3b8] hover:text-white transition-colors"><Settings className="w-6 h-6" /></button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Bell className="w-8 h-8 text-[#3b82f6]" />
              Client Notifications
              {newCount > 0 && (
                <span className="px-3 py-1 bg-[#ef4444] rounded-full text-sm font-bold animate-pulse">
                  {newCount} New
                </span>
              )}
            </h1>
            <p className="text-[#94a3b8]">View and manage new client registrations</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <motion.div 
            className="card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-[#3b82f6]" />
              <span className="text-[#94a3b8]">Total</span>
            </div>
            <div className="text-3xl font-black">{notifications.length}</div>
          </motion.div>
          
          <motion.div 
            className="card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-5 h-5 text-[#ef4444]" />
              <span className="text-[#94a3b8]">New</span>
            </div>
            <div className="text-3xl font-black text-[#ef4444]">{newCount}</div>
          </motion.div>
          
          <motion.div 
            className="card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-[#f59e0b]" />
              <span className="text-[#94a3b8]">Contacted</span>
            </div>
            <div className="text-3xl font-black text-[#f59e0b]">{notifications.filter(n => n.status === "contacted").length}</div>
          </motion.div>
          
          <motion.div 
            className="card p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="w-5 h-5 text-[#10b981]" />
              <span className="text-[#94a3b8]">Verified</span>
            </div>
            <div className="text-3xl font-black text-[#10b981]">{notifications.filter(n => n.status === "verified").length}</div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {(["all", "new", "contacted", "verified"] as const).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === status 
                  ? "bg-[#3b82f6] text-white" 
                  : "bg-[#1a1a24] text-[#94a3b8] hover:text-white"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status === "new" && newCount > 0 && ` (${newCount})`}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="card">
          <div className="p-4 border-b border-[#6366f1]/10">
            <h2 className="font-bold">Recent Registrations</h2>
          </div>
          
          <div className="divide-y divide-[#6366f1]/10">
            {filteredNotifications.map((notification, i) => (
              <motion.div 
                key={notification.id}
                className="p-4 hover:bg-[#1a1a24] transition-colors cursor-pointer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                onClick={() => setSelectedNotification(notification)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-bold text-lg">
                      {notification.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className="font-bold">{notification.name}</h3>
                      <p className="text-sm text-[#94a3b8]">{notification.email}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="mb-2">{getStatusBadge(notification.status)}</div>
                    <div className="flex items-center gap-1 text-xs text-[#94a3b8]">
                      <Clock className="w-3 h-3" />
                      {notification.date}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Detail Modal */}
        {selectedNotification && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <motion.div 
              className="card max-w-lg w-full p-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Registration Details</h2>
                <button 
                  onClick={() => setSelectedNotification(null)}
                  className="text-[#94a3b8] hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-[#1a1a24] rounded-xl">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#06b6d4] flex items-center justify-center font-bold text-xl">
                    {selectedNotification.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedNotification.name}</h3>
                    <p className="text-[#94a3b8]">{selectedNotification.email}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-[#1a1a24] rounded-xl">
                    <div className="text-sm text-[#94a3b8] mb-1">Phone</div>
                    <div className="font-semibold">{selectedNotification.phone}</div>
                  </div>
                  <div className="p-4 bg-[#1a1a24] rounded-xl">
                    <div className="text-sm text-[#94a3b8] mb-1">Status</div>
                    <div>{getStatusBadge(selectedNotification.status)}</div>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a24] rounded-xl">
                  <div className="text-sm text-[#94a3b8] mb-1">Registered</div>
                  <div className="font-semibold flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {selectedNotification.date}
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <a 
                    href={`mailto:${selectedNotification.email}`}
                    className="flex-1 py-3 bg-gradient-to-r from-[#3b82f6] to-[#06b6d4] rounded-xl font-semibold text-center hover:shadow-lg hover:shadow-[#3b82f6]/30 transition-all"
                  >
                    Send Email
                  </a>
                  <a 
                    href={`tel:${selectedNotification.phone}`}
                    className="flex-1 py-3 bg-[#10b981] rounded-xl font-semibold text-center hover:bg-[#059669] transition-all"
                  >
                    Call Client
                  </a>
                </div>

                <div className="flex gap-3 pt-2">
                  <button className="flex-1 py-3 bg-[#1a1a24] rounded-xl font-semibold hover:bg-[#252530] transition-all">
                    Mark as Contacted
                  </button>
                  <button className="flex-1 py-3 bg-[#1a1a24] rounded-xl font-semibold hover:bg-[#252530] transition-all">
                    Mark as Verified
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Email Setup Banner */}
        <motion.div 
          className="mt-8 card p-6 border-l-4 border-l-[#f59e0b] bg-[#f59e0b]/5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#f59e0b]/20 flex items-center justify-center flex-shrink-0">
              <Bell className="w-6 h-6 text-[#f59e0b]" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold mb-2">📧 Email Notifications Not Set Up</h3>
              <p className="text-sm text-[#94a3b8] mb-4">
                To receive email notifications when new clients register, set up EmailJS with your Proton email.
                <br />
                Contact <span className="text-white font-semibold">Trade Hub support</span> to configure email notifications.
              </p>
              <div className="flex gap-3">
                <button className="px-4 py-2 bg-[#f59e0b] text-black font-semibold rounded-lg hover:bg-[#d97706] transition-all">
                  Setup Email Notifications
                </button>
                <Link href="/contact" className="px-4 py-2 bg-[#1a1a24] font-semibold rounded-lg hover:bg-[#252530] transition-all">
                  Get Help
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}