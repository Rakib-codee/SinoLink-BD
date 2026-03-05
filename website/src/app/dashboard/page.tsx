"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Package,
  FileText,
  Upload,
  Clock,
  Plus,
  User,
  LogOut,
  ChevronRight,
} from "lucide-react";

// Mock data
const mockOrders = [
  {
    id: "SL-2025-0001",
    product: "Bluetooth Earbuds TWS",
    quantity: 500,
    status: "shipped",
    date: "2025-02-15",
    total: "৳2,50,000",
  },
  {
    id: "SL-2025-0002",
    product: "LED Strip Light 5M",
    quantity: 1000,
    status: "production",
    date: "2025-02-28",
    total: "৳1,80,000",
  },
  {
    id: "SL-2025-0003",
    product: "Men's Cotton T-Shirt",
    quantity: 300,
    status: "qc",
    date: "2025-03-01",
    total: "৳90,000",
  },
  {
    id: "SL-2025-0004",
    product: "Power Bank 20000mAh",
    quantity: 200,
    status: "delivered",
    date: "2025-01-20",
    total: "৳3,60,000",
  },
];

const statusColors: Record<string, string> = {
  placed: "bg-blue-500/10 text-blue-400",
  sourcing: "bg-yellow-500/10 text-yellow-400",
  production: "bg-orange-500/10 text-orange-400",
  qc: "bg-purple-500/10 text-purple-400",
  shipped: "bg-cyan-500/10 text-cyan-400",
  customs: "bg-pink-500/10 text-pink-400",
  delivered: "bg-green-500/10 text-green-400",
};

const statusLabels: Record<string, string> = {
  placed: "অর্ডার হয়েছে",
  sourcing: "সোর্সিং",
  production: "প্রোডাকশন",
  qc: "কোয়ালিটি চেক",
  shipped: "শিপ হয়েছে",
  customs: "কাস্টমস",
  delivered: "ডেলিভারি সম্পন্ন",
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("orders");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-sm text-muted">আপনার অর্ডার ও অ্যাকাউন্ট</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 px-4 py-2 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
            >
              <Plus size={14} /> নতুন Inquiry
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/10 text-muted hover:text-white rounded-md text-sm transition-all"
            >
              <LogOut size={14} /> Logout
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-white/5 pb-px">
          {[
            { key: "orders", label: "My Orders", icon: Package },
            { key: "documents", label: "Documents", icon: FileText },
            { key: "payments", label: "Payments", icon: Clock },
            { key: "profile", label: "Profile", icon: User },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm transition-all border-b-2 -mb-px ${
                  activeTab === tab.key
                    ? "border-gold text-gold"
                    : "border-transparent text-muted hover:text-white"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {mockOrders.map((order) => (
              <Link
                key={order.id}
                href={`/dashboard/orders/${order.id}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-navy/50 border border-white/5 rounded-xl hover:border-gold/20 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center shrink-0">
                    <Package size={18} className="text-muted" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-gold">{order.id}</p>
                    <p className="text-sm text-white font-medium">
                      {order.product}
                    </p>
                    <p className="text-xs text-muted">
                      Qty: {order.quantity} | Date: {order.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      statusColors[order.status]
                    }`}
                  >
                    {statusLabels[order.status]}
                  </span>
                  <span className="text-sm font-mono text-white">
                    {order.total}
                  </span>
                  <ChevronRight
                    size={16}
                    className="text-muted group-hover:text-gold transition-colors"
                  />
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Documents Tab */}
        {activeTab === "documents" && (
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-white mb-4">Documents</h3>
            <div className="space-y-3">
              {[
                { name: "Invoice_SL-2025-0001.pdf", type: "Invoice", date: "2025-02-15" },
                { name: "PackingList_SL-2025-0001.pdf", type: "Packing List", date: "2025-02-15" },
                { name: "QC_Report_SL-2025-0003.pdf", type: "QC Report", date: "2025-03-01" },
              ].map((doc) => (
                <div
                  key={doc.name}
                  className="flex items-center justify-between p-4 bg-black/20 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-gold" />
                    <div>
                      <p className="text-sm text-white">{doc.name}</p>
                      <p className="text-xs text-muted">
                        {doc.type} • {doc.date}
                      </p>
                    </div>
                  </div>
                  <button className="px-3 py-1.5 border border-white/10 rounded text-xs text-muted hover:text-white transition-colors">
                    Download
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 p-6 border-2 border-dashed border-white/10 rounded-xl text-center">
              <Upload size={24} className="text-muted mx-auto mb-2" />
              <p className="text-sm text-muted">
                Import clearance documents upload করুন
              </p>
              <button className="mt-3 px-4 py-2 bg-white/5 border border-white/10 rounded text-xs text-muted hover:text-white transition-colors">
                ফাইল বাছাই করুন
              </button>
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === "payments" && (
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-8">
            <h3 className="text-lg font-bold text-white mb-4">Payment History</h3>
            <div className="space-y-3">
              {[
                { id: "PAY-001", order: "SL-2025-0001", amount: "৳75,000", type: "Advance (30%)", date: "2025-02-15", status: "Paid" },
                { id: "PAY-002", order: "SL-2025-0001", amount: "৳1,75,000", type: "Balance (70%)", date: "2025-02-28", status: "Paid" },
                { id: "PAY-003", order: "SL-2025-0002", amount: "৳54,000", type: "Advance (30%)", date: "2025-02-28", status: "Paid" },
                { id: "PAY-004", order: "SL-2025-0002", amount: "৳1,26,000", type: "Balance (70%)", date: "—", status: "Pending" },
              ].map((pay) => (
                <div
                  key={pay.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 bg-black/20 rounded-lg"
                >
                  <div>
                    <p className="text-sm text-white">{pay.type}</p>
                    <p className="text-xs text-muted">
                      {pay.order} • {pay.date}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-gold">{pay.amount}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        pay.status === "Paid"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {pay.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 max-w-lg">
            <h3 className="text-lg font-bold text-white mb-6">Profile Settings</h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">নাম</label>
                <input
                  type="text"
                  defaultValue="মো. রাকিব হাসান"
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">ইমেইল</label>
                <input
                  type="email"
                  defaultValue="rakib@example.com"
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">ফোন</label>
                <input
                  type="tel"
                  defaultValue="+880 1XXX-XXXXXX"
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <button
                type="button"
                className="px-6 py-2.5 bg-red hover:bg-red-dim text-white rounded-lg text-sm transition-all"
              >
                আপডেট করুন
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
