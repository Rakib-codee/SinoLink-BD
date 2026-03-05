import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, HelpCircle, ArrowRight, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing | SinoLink BD",
  description:
    "SinoLink BD-এর স্বচ্ছ মূল্য তালিকা। কোনো hidden charge নেই।",
};

const pricingTiers = [
  {
    category: "Sourcing Commission",
    categoryBn: "সোর্সিং কমিশন",
    items: [
      { service: "B2B Bulk Sourcing", rate: "Product value-এর 5-8%", note: "Order size-ভেদে কমে" },
      { service: "B2C Personal Shopping", rate: "Product value-এর 8-10%", note: "Min ৳500 service fee" },
      { service: "Monthly Retainer (B2B)", rate: "৳25,000 — ৳50,000/month", note: "Regular clients-এর জন্য" },
    ],
  },
  {
    category: "Quality Inspection",
    categoryBn: "কোয়ালিটি ইন্সপেকশন",
    items: [
      { service: "Basic (Photo Report)", rate: "৳3,000", note: "5 products পর্যন্ত" },
      { service: "Standard (Video + Report)", rate: "৳5,000", note: "Factory visit সহ" },
      { service: "Premium (Full AQL)", rate: "৳10,000", note: "AQL sampling + detailed report" },
    ],
  },
  {
    category: "Freight & Shipping",
    categoryBn: "শিপিং খরচ",
    items: [
      { service: "Sea Freight", rate: "৳150 — ৳250/kg", note: "20-35 days delivery" },
      { service: "Air Freight", rate: "৳450 — ৳700/kg", note: "5-10 days delivery" },
      { service: "Express (DHL/FedEx)", rate: "৳800 — ৳1,500/kg", note: "3-5 days delivery" },
    ],
  },
  {
    category: "Additional Services",
    categoryBn: "অতিরিক্ত সেবা",
    items: [
      { service: "Customs Clearance", rate: "৳3,000 — ৳8,000", note: "Per shipment" },
      { service: "Product Research Report", rate: "৳2,000 — ৳5,000", note: "Per product category" },
      { service: "Consolidation", rate: "৳500/package", note: "7 days free storage" },
      { service: "Documentation", rate: "৳1,000 — ৳2,500", note: "Invoice, CO, etc." },
    ],
  },
];

const faqs = [
  {
    q: "কোনো hidden charge আছে?",
    a: "না! আমাদের pricing সম্পূর্ণ transparent. Quote-এ যা থাকবে, তার বাইরে কোনো extra charge নেই।",
  },
  {
    q: "Payment কীভাবে করব?",
    a: "Bank transfer, bKash, Nagad, বা SSLCommerz-এ payment করতে পারবেন। B2B client-দের জন্য LC/TT option আছে।",
  },
  {
    q: "কমিশন কি negotiate করা যায়?",
    a: "হ্যাঁ! Regular client বা বড় order-এ কমিশন negotiate করা যায়। Monthly retainer plan-ও available।",
  },
  {
    q: "Sample cost কে বহন করে?",
    a: "Sample cost + courier charge client বহন করে। তবে অনেক supplier bulk order confirm হলে sample cost waive করে।",
  },
  {
    q: "Refund policy কী?",
    a: "QC fail হলে বা supplier error হলে full refund বা replacement arrange করি। Shipping cost non-refundable।",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">TRANSPARENT PRICING</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            স্বচ্ছ <em className="italic text-gold">মূল্য তালিকা</em>
          </h1>
          <p className="text-lg text-muted">
            কোনো hidden charge নেই — আপনি যা দেখবেন, তাই পাবেন
          </p>
        </div>

        {/* Pricing Tables */}
        <div className="space-y-8">
          {pricingTiers.map((tier) => (
            <div
              key={tier.category}
              className="bg-navy/50 border border-white/5 rounded-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-white/5">
                <h2 className="text-lg font-bold text-white">{tier.categoryBn}</h2>
                <p className="text-xs font-mono text-gold/70">{tier.category}</p>
              </div>

              <div className="divide-y divide-white/5">
                {tier.items.map((item) => (
                  <div
                    key={item.service}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 hover:bg-white/[0.02] transition-colors"
                  >
                    <div className="mb-2 sm:mb-0">
                      <p className="text-sm text-white font-medium">
                        {item.service}
                      </p>
                      <p className="text-xs text-muted">{item.note}</p>
                    </div>
                    <span className="text-sm font-mono text-gold font-medium">
                      {item.rate}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">FAQ</div>
            <h2 className="font-serif text-2xl font-bold text-white mb-2 leading-tight">
              সচরাচর <em className="italic text-gold">জিজ্ঞাসা</em>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                className="bg-navy/50 border border-white/5 rounded-xl p-5"
              >
                <div className="flex items-start gap-3">
                  <HelpCircle size={18} className="text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-white font-medium mb-2">{faq.q}</p>
                    <p className="text-sm text-muted">{faq.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-navy/50 border border-white/5 rounded-2xl p-10">
          <h3 className="text-xl font-bold text-white mb-2">
            Custom quote চান?
          </h3>
          <p className="text-muted text-sm mb-6">
            আপনার specific requirement জানান — personalized quotation পাঠাব।
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
            >
              ফ্রি Quote নিন <ArrowRight size={14} />
            </Link>
            <a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-whatsapp hover:opacity-90 text-white rounded-md text-sm transition-all"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
