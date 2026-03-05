"use client";

import { useState } from "react";
import {
  Package,
  Users,
  Mail,
  FileText,
  BarChart3,
  ChevronRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Eye,
} from "lucide-react";

// Mock data
const mockStats = {
  totalOrders: 156,
  pendingOrders: 12,
  totalRevenue: "৳45,60,000",
  activeClients: 87,
  newInquiries: 5,
};

const mockInquiries = [
  { id: "INQ-001", name: "করিম উদ্দিন", product: "Bluetooth Speaker", status: "new", date: "2025-03-05" },
  { id: "INQ-002", name: "রুবিনা আক্তার", product: "Women's Kurti (500 pcs)", status: "contacted", date: "2025-03-04" },
  { id: "INQ-003", name: "জাহিদ হাসান", product: "LED Bulb 9W", status: "quoted", date: "2025-03-03" },
  { id: "INQ-004", name: "সুমাইয়া তাসনিম", product: "iPhone Case", status: "new", date: "2025-03-05" },
  { id: "INQ-005", name: "আরিফ খান", product: "Men's Sneakers", status: "converted", date: "2025-03-01" },
];

const mockOrders = [
  { id: "SL-2025-0001", client: "মো. রাকিব", product: "Bluetooth Earbuds", status: "shipped", total: "৳2,50,000" },
  { id: "SL-2025-0002", client: "ফাহিম আহমেদ", product: "LED Strip Light", status: "production", total: "৳1,80,000" },
  { id: "SL-2025-0003", client: "সাবরিনা", product: "Cotton T-Shirt", status: "qc", total: "৳90,000" },
  { id: "SL-2025-0004", client: "আরিফ হোসেন", product: "Power Bank", status: "delivered", total: "৳3,60,000" },
  { id: "SL-2025-0005", client: "তানিয়া ইসলাম", product: "Sunglasses", status: "placed", total: "৳45,000" },
];

const statusColors: Record<string, string> = {
  new: "bg-blue-500/10 text-blue-400",
  contacted: "bg-yellow-500/10 text-yellow-400",
  quoted: "bg-purple-500/10 text-purple-400",
  converted: "bg-green-500/10 text-green-400",
  closed: "bg-red-500/10 text-red-400",
  placed: "bg-blue-500/10 text-blue-400",
  sourcing: "bg-yellow-500/10 text-yellow-400",
  production: "bg-orange-500/10 text-orange-400",
  qc: "bg-purple-500/10 text-purple-400",
  shipped: "bg-cyan-500/10 text-cyan-400",
  customs: "bg-pink-500/10 text-pink-400",
  delivered: "bg-green-500/10 text-green-400",
};

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [newStatus, setNewStatus] = useState("");

  const handleUpdateStatus = (orderId: string) => {
    // In production, this would call the API
    alert(`Order ${orderId} status updated to: ${newStatus}`);
    setSelectedOrder(null);
    setNewStatus("");
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-sm text-muted">SinoLink BD Management Dashboard</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 border-b border-white/5 pb-px overflow-x-auto">
          {[
            { key: "overview", label: "Overview", icon: BarChart3 },
            { key: "orders", label: "Orders", icon: Package },
            { key: "inquiries", label: "Inquiries", icon: Mail },
            { key: "clients", label: "Clients", icon: Users },
            { key: "invoices", label: "Invoices", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap transition-all border-b-2 -mb-px ${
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

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
              {[
                { label: "Total Orders", value: mockStats.totalOrders, icon: Package, color: "text-blue-400" },
                { label: "Pending", value: mockStats.pendingOrders, icon: Clock, color: "text-yellow-400" },
                { label: "Revenue", value: mockStats.totalRevenue, icon: BarChart3, color: "text-green-400" },
                { label: "Clients", value: mockStats.activeClients, icon: Users, color: "text-purple-400" },
                { label: "New Inquiries", value: mockStats.newInquiries, icon: Mail, color: "text-red-400" },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="bg-navy/50 border border-white/5 rounded-xl p-5"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Icon size={16} className={stat.color} />
                      <span className="text-xs text-muted">{stat.label}</span>
                    </div>
                    <p className="text-xl font-bold text-white">{stat.value}</p>
                  </div>
                );
              })}
            </div>

            {/* Recent Activity */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Inquiries */}
              <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-wider">
                    Recent Inquiries
                  </h3>
                  <button
                    onClick={() => setActiveTab("inquiries")}
                    className="text-xs text-muted hover:text-gold transition-colors"
                  >
                    View All →
                  </button>
                </div>
                <div className="space-y-3">
                  {mockInquiries.slice(0, 3).map((inq) => (
                    <div
                      key={inq.id}
                      className="flex items-center justify-between p-3 bg-black/20 rounded-lg"
                    >
                      <div>
                        <p className="text-sm text-white">{inq.name}</p>
                        <p className="text-xs text-muted">{inq.product}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs ${statusColors[inq.status]}`}>
                        {inq.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Orders */}
              <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-mono text-gold uppercase tracking-wider">
                    Recent Orders
                  </h3>
                  <button
                    onClick={() => setActiveTab("orders")}
                    className="text-xs text-muted hover:text-gold transition-colors"
                  >
                    View All →
                  </button>
                </div>
                <div className="space-y-3">
                  {mockOrders.slice(0, 3).map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-3 bg-black/20 rounded-lg"
                    >
                      <div>
                        <p className="text-xs font-mono text-gold">{order.id}</p>
                        <p className="text-sm text-white">{order.product}</p>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-xs ${statusColors[order.status]}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === "orders" && (
          <div>
            <div className="space-y-3">
              {mockOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-navy/50 border border-white/5 rounded-xl"
                >
                  <div>
                    <p className="text-xs font-mono text-gold">{order.id}</p>
                    <p className="text-sm text-white font-medium">{order.product}</p>
                    <p className="text-xs text-muted">Client: {order.client}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-2 py-0.5 rounded text-xs ${statusColors[order.status]}`}>
                      {order.status}
                    </span>
                    <span className="text-sm font-mono text-white">{order.total}</span>
                    {selectedOrder === order.id ? (
                      <div className="flex items-center gap-2">
                        <select
                          value={newStatus}
                          onChange={(e) => setNewStatus(e.target.value)}
                          className="px-2 py-1 bg-black/40 border border-white/10 rounded text-xs text-white"
                        >
                          <option value="">Select</option>
                          {["placed", "sourcing", "production", "qc", "shipped", "customs", "delivered"].map((s) => (
                            <option key={s} value={s}>{s}</option>
                          ))}
                        </select>
                        <button
                          onClick={() => handleUpdateStatus(order.id)}
                          disabled={!newStatus}
                          className="px-2 py-1 bg-gold text-black rounded text-xs disabled:opacity-50"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => setSelectedOrder(null)}
                          className="px-2 py-1 text-xs text-muted"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setSelectedOrder(order.id)}
                        className="px-3 py-1 border border-white/10 rounded text-xs text-muted hover:text-white transition-colors"
                      >
                        Update
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inquiries Tab */}
        {activeTab === "inquiries" && (
          <div className="space-y-3">
            {mockInquiries.map((inq) => (
              <div
                key={inq.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 bg-navy/50 border border-white/5 rounded-xl"
              >
                <div>
                  <p className="text-xs font-mono text-muted">{inq.id}</p>
                  <p className="text-sm text-white font-medium">{inq.name}</p>
                  <p className="text-xs text-muted">Product: {inq.product} | Date: {inq.date}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded text-xs ${statusColors[inq.status]}`}>
                    {inq.status}
                  </span>
                  <button className="px-3 py-1 border border-white/10 rounded text-xs text-muted hover:text-white transition-colors flex items-center gap-1">
                    <Eye size={12} /> View
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Clients Tab */}
        {activeTab === "clients" && (
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Client List</h3>
            <div className="space-y-3">
              {[
                { name: "মো. রাকিব হাসান", email: "rakib@example.com", type: "B2B", orders: 8 },
                { name: "ফাহিম আহমেদ", email: "fahim@example.com", type: "B2B", orders: 5 },
                { name: "সাবরিনা তাসনিম", email: "sabrina@example.com", type: "B2C", orders: 3 },
                { name: "আরিফ হোসেন", email: "arif@example.com", type: "B2C", orders: 2 },
                { name: "তানিয়া ইসলাম", email: "tania@example.com", type: "B2B", orders: 12 },
              ].map((client) => (
                <div
                  key={client.email}
                  className="flex items-center justify-between p-4 bg-black/20 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-red/10 rounded-full flex items-center justify-center text-red font-bold text-sm">
                      {client.name[0]}
                    </div>
                    <div>
                      <p className="text-sm text-white">{client.name}</p>
                      <p className="text-xs text-muted">{client.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 bg-gold/10 text-gold text-xs rounded">
                      {client.type}
                    </span>
                    <span className="text-xs text-muted">{client.orders} orders</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Invoices Tab */}
        {activeTab === "invoices" && (
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Invoice Generator</h3>
              <button className="px-4 py-2 bg-red hover:bg-red-dim text-white rounded text-sm transition-all">
                + New Invoice
              </button>
            </div>
            <div className="space-y-3">
              {[
                { id: "INV-001", client: "মো. রাকিব", amount: "৳2,50,000", date: "2025-02-15", status: "Paid" },
                { id: "INV-002", client: "ফাহিম আহমেদ", amount: "৳1,80,000", date: "2025-02-28", status: "Pending" },
                { id: "INV-003", client: "সাবরিনা", amount: "৳90,000", date: "2025-03-01", status: "Paid" },
              ].map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between p-4 bg-black/20 rounded-lg"
                >
                  <div>
                    <p className="text-xs font-mono text-gold">{inv.id}</p>
                    <p className="text-sm text-white">{inv.client}</p>
                    <p className="text-xs text-muted">{inv.date}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono text-white">{inv.amount}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs ${
                        inv.status === "Paid"
                          ? "bg-green-500/10 text-green-400"
                          : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {inv.status}
                    </span>
                    <button className="px-2 py-1 text-xs text-muted hover:text-gold transition-colors">
                      PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
