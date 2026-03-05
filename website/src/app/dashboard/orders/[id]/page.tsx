"use client";

import Link from "next/link";
import { use } from "react";
import {
  ArrowLeft,
  Package,
  Search,
  Clock,
  ShieldCheck,
  Truck,
  MapPin,
  CheckCircle,
  FileText,
  Image as ImageIcon,
} from "lucide-react";

const statusStages = [
  { key: "placed", label: "Order Placed", labelBn: "অর্ডার হয়েছে", icon: Package },
  { key: "sourcing", label: "Sourcing", labelBn: "সোর্সিং", icon: Search },
  { key: "production", label: "Production", labelBn: "প্রোডাকশন", icon: Clock },
  { key: "qc", label: "QC Passed", labelBn: "কোয়ালিটি চেক", icon: ShieldCheck },
  { key: "shipped", label: "Shipped", labelBn: "শিপ হয়েছে", icon: Truck },
  { key: "customs", label: "Customs", labelBn: "কাস্টমস", icon: MapPin },
  { key: "delivered", label: "Delivered", labelBn: "ডেলিভারি সম্পন্ন", icon: CheckCircle },
];

// Mock order data
const mockOrderDetail = {
  id: "SL-2025-0001",
  product: "Bluetooth Earbuds TWS",
  quantity: 500,
  unitPrice: 350,
  totalProductCost: 175000,
  serviceFee: 15000,
  shippingCost: 60000,
  grandTotal: 250000,
  currency: "BDT",
  status: "shipped",
  trackingNumber: "CNBD2025031234",
  shippingCompany: "YTO Express",
  estimatedDelivery: "2025-03-15",
  createdAt: "2025-02-15",
  statusHistory: [
    { status: "placed", note: "Order received", updatedAt: "2025-02-15" },
    { status: "sourcing", note: "Supplier shortlisted", updatedAt: "2025-02-17" },
    { status: "production", note: "Production started", updatedAt: "2025-02-20" },
    { status: "qc", note: "QC passed — 498/500 OK", updatedAt: "2025-02-27" },
    { status: "shipped", note: "Shipped via sea freight", updatedAt: "2025-03-01" },
  ],
  photos: ["Product Sample 1", "Production Line", "QC Report Photo", "Packaging"],
  documents: ["Invoice_SL-2025-0001.pdf", "PackingList_SL-2025-0001.pdf", "BL_SL-2025-0001.pdf"],
};

type Params = Promise<{ id: string }>;

export default function OrderDetailPage({ params }: { params: Params }) {
  const { id } = use(params);
  const order = mockOrderDetail;
  const currentIdx = statusStages.findIndex((s) => s.key === order.status);

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-6"
        >
          <ArrowLeft size={14} /> Dashboard-এ ফিরুন
        </Link>

        {/* Order Header */}
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-gold">{order.id}</p>
              <h1 className="text-xl font-bold text-white">{order.product}</h1>
              <p className="text-sm text-muted">
                Qty: {order.quantity} | Ordered: {order.createdAt}
              </p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gold font-mono">
                ৳{order.grandTotal.toLocaleString()}
              </p>
              <p className="text-xs text-muted">Grand Total</p>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/5">
            <div>
              <p className="text-xs text-muted">Product Cost</p>
              <p className="text-sm text-white font-mono">
                ৳{order.totalProductCost.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Service Fee</p>
              <p className="text-sm text-white font-mono">
                ৳{order.serviceFee.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Shipping</p>
              <p className="text-sm text-white font-mono">
                ৳{order.shippingCost.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted">Unit Price</p>
              <p className="text-sm text-white font-mono">৳{order.unitPrice}</p>
            </div>
          </div>

          {order.trackingNumber && (
            <div className="mt-4 flex flex-wrap gap-4 text-xs">
              <div className="px-3 py-2 bg-white/5 rounded-lg">
                <span className="text-muted">Tracking: </span>
                <span className="font-mono text-gold">{order.trackingNumber}</span>
              </div>
              <div className="px-3 py-2 bg-white/5 rounded-lg">
                <span className="text-muted">Carrier: </span>
                <span className="text-white">{order.shippingCompany}</span>
              </div>
              <div className="px-3 py-2 bg-white/5 rounded-lg">
                <span className="text-muted">ETA: </span>
                <span className="text-white">{order.estimatedDelivery}</span>
              </div>
            </div>
          )}
        </div>

        {/* Status Timeline */}
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-6 mb-6">
          <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-6">
            Order Timeline
          </h3>
          <div className="space-y-6">
            {statusStages.map((stage, i) => {
              const Icon = stage.icon;
              const isComplete = i <= currentIdx;
              const isCurrent = i === currentIdx;
              const historyEntry = order.statusHistory.find(
                (h) => h.status === stage.key
              );

              return (
                <div key={stage.key} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        isComplete
                          ? isCurrent
                            ? "bg-gold text-black"
                            : "bg-green-500/20 text-green-500"
                          : "bg-white/5 text-muted"
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    {i < statusStages.length - 1 && (
                      <div
                        className={`w-px h-8 ${
                          i < currentIdx ? "bg-green-500/30" : "bg-white/5"
                        }`}
                      />
                    )}
                  </div>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        isComplete ? "text-white" : "text-muted"
                      }`}
                    >
                      {stage.labelBn}
                    </p>
                    {historyEntry && (
                      <div className="mt-1">
                        <p className="text-xs text-muted">{historyEntry.note}</p>
                        <p className="text-xs text-muted/70">
                          {historyEntry.updatedAt}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Photos & Documents */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Photos */}
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
              Photos
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {order.photos.map((photo) => (
                <div
                  key={photo}
                  className="aspect-square bg-black/40 border border-white/5 rounded-lg flex items-center justify-center"
                >
                  <div className="text-center">
                    <ImageIcon size={24} className="text-muted mx-auto mb-1" />
                    <p className="text-xs text-muted">{photo}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
              Documents
            </h3>
            <div className="space-y-3">
              {order.documents.map((doc) => (
                <div
                  key={doc}
                  className="flex items-center justify-between p-3 bg-black/20 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={16} className="text-gold" />
                    <span className="text-sm text-white">{doc}</span>
                  </div>
                  <button className="px-2 py-1 text-xs text-muted hover:text-gold transition-colors">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
