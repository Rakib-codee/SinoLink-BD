"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  ShieldCheck,
  Truck,
  FileSearch,
  Package,
  ChevronDown,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const services = [
  {
    id: "b2b",
    icon: Search,
    title: "B2B Bulk Sourcing",
    titleBn: "বিটুবি বাল্ক সোর্সিং",
    desc: "আপনার ব্যবসার জন্য China থেকে bulk order-এ পণ্য sourcing করি। Verified supplier খুঁজে দেওয়া থেকে শুরু করে negotiation, sample arrangement, এবং order placement পর্যন্ত — সবকিছু আমরা handle করি।",
    included: [
      "Verified supplier search & shortlisting",
      "Price negotiation & best deal",
      "Sample arrangement & approval",
      "Order placement & payment handling",
      "Production monitoring",
      "Dedicated account manager",
    ],
    pricing: "Product value-এর 5-10% commission",
    process: [
      "চাহিদা জানান",
      "Supplier shortlist (48 hrs)",
      "Sample approval",
      "Order & payment",
      "Production tracking",
      "QC & delivery",
    ],
    faqs: [
      {
        q: "Minimum order quantity (MOQ) কত?",
        a: "Supplier-ভেদে MOQ ভিন্ন হয়। সাধারণত electronics-এ 50-100 pcs এবং fashion-এ 100-500 pcs।",
      },
      {
        q: "47 ঘণ্টায় কি সত্যিই quotation পাওয়া যায়?",
        a: "হ্যাঁ! আমাদের China office-এ dedicated sourcing team আছে যারা ৪৮ ঘণ্টার মধ্যে quotation ready করে।",
      },
    ],
  },
  {
    id: "b2c",
    icon: ShoppingBag,
    title: "B2C Personal Shopping",
    titleBn: "ব্যক্তিগত শপিং",
    desc: "ব্যক্তিগতভাবে China থেকে পণ্য কিনতে চান? ছোট quantity-তেও আমরা order handle করি। Taobao, 1688, বা Alibaba — যেকোনো platform থেকে কিনে দিই।",
    included: [
      "Taobao, 1688, Alibaba থেকে order",
      "ছোট quantity-তেও service",
      "Product verification",
      "Consolidated shipping",
      "WhatsApp-এ real-time update",
      "Cash on Delivery option (Dhaka)",
    ],
    pricing: "Minimum ৫০০ টাকা service fee + product cost",
    process: [
      "Product link/details দিন",
      "Price confirmation",
      "Payment",
      "Order placement",
      "Shipping",
      "Delivery",
    ],
    faqs: [
      {
        q: "একটি পণ্যও কি order করা যায়?",
        a: "হ্যাঁ! তবে shipping cost individual item-এ বেশি পড়তে পারে। Consolidated shipping-এ cost কমে।",
      },
      {
        q: "কতদিনে পণ্য পাব?",
        a: "Air freight-এ 7-12 দিন, Sea freight-এ 25-40 দিন।",
      },
    ],
  },
  {
    id: "qc",
    icon: ShieldCheck,
    title: "Quality Inspection",
    titleBn: "কোয়ালিটি ইন্সপেকশন",
    desc: "পণ্য পাঠানোর আগে factory-তে গিয়ে quality check করি। Video inspection, AQL sampling, এবং detailed report — সবকিছু পাবেন।",
    included: [
      "Factory/warehouse visit",
      "Video inspection report",
      "AQL sampling inspection",
      "Defect photo documentation",
      "Detailed written QC report",
      "Re-inspection if needed",
    ],
    pricing: "Basic: ৳3,000 | Standard: ৳5,000 | Premium: ৳10,000",
    process: [
      "Inspection booking",
      "Factory visit scheduling",
      "On-site inspection",
      "Report preparation",
      "Report delivery (24 hrs)",
      "Approval/rejection decision",
    ],
    faqs: [
      {
        q: "Video inspection কী?",
        a: "আমাদের team factory-তে গিয়ে live video call-এ পণ্য দেখাবে, অথবা recorded video report পাঠাবে।",
      },
      {
        q: "Inspection fail হলে কী হবে?",
        a: "Fail হলে supplier-কে re-work করতে বলা হয় এবং re-inspection (free of charge) করা হয়।",
      },
    ],
  },
  {
    id: "freight",
    icon: Truck,
    title: "Freight & Customs",
    titleBn: "শিপিং ও কাস্টমস",
    desc: "Sea freight, air freight, এবং Bangladesh customs clearance — সবকিছু আমরা arrange করি। Door-to-door delivery service।",
    included: [
      "Sea freight (20-35 days)",
      "Air freight (5-10 days)",
      "Door-to-door delivery",
      "Bangladesh customs clearance",
      "Import documentation",
      "Real-time tracking",
    ],
    pricing: "Sea: ৳150-250/kg | Air: ৳450-700/kg",
    process: [
      "Shipping method selection",
      "Booking & documentation",
      "Pickup from supplier",
      "Transit tracking",
      "Bangladesh customs",
      "Delivery to your door",
    ],
    faqs: [
      {
        q: "Sea freight আর air freight-এর পার্থক্য কী?",
        a: "Sea freight সাশ্রয়ী (20-35 দিন), air freight দ্রুত (5-10 দিন) কিন্তু বেশি খরচ।",
      },
      {
        q: "Customs clearance-এর জন্য কী কী document লাগে?",
        a: "Commercial invoice, packing list, BL/AWB, IRC copy, TIN certificate।",
      },
    ],
  },
  {
    id: "research",
    icon: FileSearch,
    title: "Product Research",
    titleBn: "পণ্য গবেষণা",
    desc: "কোন পণ্য কোথা থেকে সবচেয়ে ভালো দামে পাওয়া যায় — আমরা বিস্তারিত research করে report দিই।",
    included: [
      "Market research report",
      "Top 5 supplier comparison",
      "Price analysis (FOB, CIF)",
      "MOQ & lead time info",
      "Quality tier comparison",
      "Recommendation with reasoning",
    ],
    pricing: "Report fee: ৳2,000 — ৳5,000",
    process: [
      "Product brief দিন",
      "Research initiation",
      "Supplier shortlisting",
      "Sample collection (optional)",
      "Comparative report",
      "Recommendation delivery",
    ],
    faqs: [
      {
        q: "Research report-এ কী কী থাকে?",
        a: "Top 5 supplier list, price comparison, MOQ, lead time, quality rating, এবং আমাদের recommendation।",
      },
    ],
  },
  {
    id: "consolidation",
    icon: Package,
    title: "Consolidation",
    titleBn: "কনসলিডেশন",
    desc: "একাধিক supplier থেকে কেনা পণ্য আমাদের Guangzhou warehouse-এ collect করে একটি shipment-এ পাঠাই — shipping cost অনেক কমে!",
    included: [
      "Guangzhou warehouse storage (7 days free)",
      "Multiple supplier collection",
      "Repackaging & labeling",
      "Combined shipping",
      "Weight & dimension optimization",
      "Photo documentation",
    ],
    pricing: "Consolidation fee: ৳500/package + shipping cost",
    process: [
      "Suppliers-দের আমাদের warehouse address দিন",
      "We collect all packages",
      "Quality check & photo",
      "Repack & consolidate",
      "Single shipment booking",
      "Delivery",
    ],
    faqs: [
      {
        q: "কতদিন warehouse-এ রাখা যায়?",
        a: "৭ দিন ফ্রি storage। এরপর প্রতিদিন ৳50/package।",
      },
    ],
  },
];

export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">OUR SERVICES</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            আমাদের <em className="italic text-gold">সেবাসমূহ</em>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            China-to-Bangladesh product sourcing-এর সম্পূর্ণ সমাধান — B2B bulk
            order থেকে শুরু করে ব্যক্তিগত shopping পর্যন্ত
          </p>
        </div>

        {/* Services */}
        <div className="space-y-16">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                id={service.id}
                className="scroll-mt-24"
              >
                <div className="bg-navy/50 border border-white/5 rounded-2xl overflow-hidden">
                  {/* Service Header */}
                  <div className="p-8 border-b border-white/5">
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 bg-red/10 rounded-xl flex items-center justify-center shrink-0">
                        <Icon className="text-red" size={28} />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">
                          {service.titleBn}
                        </h2>
                        <p className="text-sm font-mono text-gold/70 mt-1">
                          {service.title}
                        </p>
                        <p className="text-muted mt-3 leading-relaxed">
                          {service.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/5">
                    {/* What's Included */}
                    <div className="p-8">
                      <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-3">
                        {service.included.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle
                              size={16}
                              className="text-green-500 mt-0.5 shrink-0"
                            />
                            <span className="text-sm text-muted">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 pt-4 border-t border-white/5">
                        <p className="text-xs font-mono text-gold/70 mb-1">
                          PRICING
                        </p>
                        <p className="text-sm text-white font-medium">
                          {service.pricing}
                        </p>
                      </div>
                    </div>

                    {/* Process Timeline */}
                    <div className="p-8">
                      <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                        Process
                      </h3>
                      <div className="space-y-4">
                        {service.process.map((step, i) => (
                          <div key={step} className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                              <span className="text-xs text-red font-mono font-bold">
                                {i + 1}
                              </span>
                            </div>
                            <span className="text-sm text-muted">{step}</span>
                          </div>
                        ))}
                      </div>

                      {/* FAQ */}
                      <div className="mt-6 pt-4 border-t border-white/5">
                        <p className="text-xs font-mono text-gold/70 mb-3">FAQ</p>
                        {service.faqs.map((faq) => (
                          <div key={faq.q} className="mb-2">
                            <button
                              onClick={() =>
                                setOpenFaq(
                                  openFaq === `${service.id}-${faq.q}`
                                    ? null
                                    : `${service.id}-${faq.q}`
                                )
                              }
                              className="flex items-center justify-between w-full text-left py-2"
                            >
                              <span className="text-sm text-white">{faq.q}</span>
                              <ChevronDown
                                size={14}
                                className={`text-muted transition-transform ${
                                  openFaq === `${service.id}-${faq.q}`
                                    ? "rotate-180"
                                    : ""
                                }`}
                              />
                            </button>
                            {openFaq === `${service.id}-${faq.q}` && (
                              <p className="text-xs text-muted pb-2 pl-2 border-l-2 border-gold/30">
                                {faq.a}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="p-6 bg-black/20 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-muted">
                      {service.titleBn} সেবা নিতে চান?
                    </p>
                    <Link
                      href="/get-quote"
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
                    >
                      Quote নিন
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
