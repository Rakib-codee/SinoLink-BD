"use client";

import { useState } from "react";
import { Search, Package, Truck, ShieldCheck, CheckCircle, Clock, MapPin, Phone } from "lucide-react";

const statusStages = [
  { key: "placed", label: "Order Placed", labelBn: "অর্ডার হয়েছে", icon: Package },
  { key: "sourcing", label: "Sourcing", labelBn: "সোর্সিং চলছে", icon: Search },
  { key: "production", label: "Production", labelBn: "প্রোডাকশন", icon: Clock },
  { key: "qc", label: "QC Passed", labelBn: "কোয়ালিটি চেক", icon: ShieldCheck },
  { key: "shipped", label: "Shipped", labelBn: "শিপ করা হয়েছে", icon: Truck },
  { key: "customs", label: "Customs", labelBn: "কাস্টমস", icon: MapPin },
  { key: "delivered", label: "Delivered", labelBn: "ডেলিভারি সম্পন্ন", icon: CheckCircle },
];

// Mock data for demonstration
const mockOrders: Record<string, { status: string; product: string; lastUpdate: string; tracking?: string }> = {
  "SL-2025-0001": {
    status: "shipped",
    product: "Bluetooth Earbuds (500 pcs)",
    lastUpdate: "2025-03-01T10:30:00Z",
    tracking: "CNBD2025031234",
  },
  "SL-2025-0002": {
    status: "production",
    product: "LED Strip Light (1000 pcs)",
    lastUpdate: "2025-02-28T14:00:00Z",
  },
};

export default function TrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [result, setResult] = useState<typeof mockOrders[string] | null>(null);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);

    // In production, this would call the API
    setTimeout(() => {
      const order = mockOrders[orderId.toUpperCase()];
      setResult(order || null);
      setLoading(false);
    }, 1000);
  };

  const getStageIndex = (status: string) =>
    statusStages.findIndex((s) => s.key === status);

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">ORDER TRACKING</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            অর্ডার <em className="italic text-gold">ট্র্যাক</em> করুন
          </h1>
          <p className="text-lg text-muted">
            আপনার Order ID দিয়ে real-time status দেখুন
          </p>
        </div>

        {/* Search Form */}
        <form
          onSubmit={handleSearch}
          className="bg-navy/50 border border-white/5 rounded-2xl p-6 mb-8"
        >
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm text-muted mb-1.5">Order ID</label>
              <input
                type="text"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                required
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="SL-2025-XXXX"
              />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1.5">ফোন নম্বর</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="+880 1XXX-XXXXXX"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red hover:bg-red-dim disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-all"
          >
            {loading ? (
              <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
            ) : (
              <>
                <Search size={16} /> ট্র্যাক করুন
              </>
            )}
          </button>
        </form>

        {/* Result */}
        {searched && !loading && (
          <>
            {result ? (
              <div className="bg-navy/50 border border-white/5 rounded-2xl overflow-hidden">
                {/* Order Info */}
                <div className="p-6 border-b border-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono text-gold">{orderId.toUpperCase()}</p>
                      <p className="text-white font-medium">{result.product}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted">Last Updated</p>
                      <p className="text-sm text-white">
                        {new Date(result.lastUpdate).toLocaleDateString("bn-BD")}
                      </p>
                    </div>
                  </div>
                  {result.tracking && (
                    <div className="mt-3 px-3 py-2 bg-white/5 rounded-lg inline-block">
                      <span className="text-xs text-muted">Tracking: </span>
                      <span className="text-xs font-mono text-gold">
                        {result.tracking}
                      </span>
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="p-6">
                  <div className="space-y-6">
                    {statusStages.map((stage, i) => {
                      const Icon = stage.icon;
                      const currentIdx = getStageIndex(result.status);
                      const isComplete = i <= currentIdx;
                      const isCurrent = i === currentIdx;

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
                            <p className="text-xs text-muted">{stage.label}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Contact Support */}
                <div className="p-6 bg-black/20 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-sm text-muted">প্রশ্ন আছে?</p>
                  <a
                    href={`https://wa.me/8801XXXXXXXXX?text=${encodeURIComponent(
                      `আমার order #${orderId} সম্পর্কে জানতে চাই।`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-whatsapp hover:opacity-90 text-white rounded-md text-sm transition-all"
                  >
                    <Phone size={14} /> Support-এ যোগাযোগ
                  </a>
                </div>
              </div>
            ) : (
              <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 text-center">
                <p className="text-muted">
                  কোনো order পাওয়া যায়নি। Order ID ও ফোন নম্বর সঠিক কিনা যাচাই করুন।
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
