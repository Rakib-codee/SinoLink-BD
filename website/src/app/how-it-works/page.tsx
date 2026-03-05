import type { Metadata } from "next";
import Link from "next/link";
import {
  ClipboardList,
  Search,
  PackageCheck,
  CreditCard,
  Eye,
  ShieldCheck,
  Truck,
  ArrowRight,
  FileText,
} from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works | SinoLink BD",
  description:
    "জানুন কীভাবে SinoLink BD China থেকে Bangladesh-এ পণ্য আনে — ৭টি সহজ ধাপে।",
};

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Inquiry & Requirement",
    titleBn: "চাহিদা ও প্রয়োজনীয়তা",
    desc: "আমাদের quote form পূরণ করুন বা WhatsApp-এ জানান কী পণ্য দরকার। Product name, quantity, budget, এবং deadline — যত detail দেবেন, তত ভালো quotation পাবেন।",
    details: [
      "Quote form বা WhatsApp-এ contact করুন",
      "Product details, quantity, budget জানান",
      "Reference image বা Alibaba/1688 link দিন",
      "24 ঘণ্টায় আমরা contact করব",
    ],
  },
  {
    icon: Search,
    step: "02",
    title: "Sourcing & Quotation",
    titleBn: "সোর্সিং ও কোটেশন",
    desc: "৪৮ ঘণ্টার মধ্যে আমাদের China team verified supplier খুঁজে বের করে। Multiple supplier-এর comparative quotation পাঠাই — price, MOQ, lead time সহ।",
    details: [
      "৪৮ ঘণ্টায় quotation ready",
      "Top 3-5 verified supplier comparison",
      "FOB/CIF price breakdown",
      "MOQ, lead time, payment terms",
    ],
  },
  {
    icon: PackageCheck,
    step: "03",
    title: "Sample & Approval",
    titleBn: "স্যাম্পল ও অনুমোদন",
    desc: "Supplier select করার পর sample order দিই। Sample আপনার কাছে পাঠিয়ে approve করাই — bulk order-এর আগে quality যাচাই করুন।",
    details: [
      "Sample order placement",
      "Sample delivery (7-14 days)",
      "Quality review & approval",
      "Modification request (if needed)",
    ],
  },
  {
    icon: CreditCard,
    step: "04",
    title: "Payment & Order Confirmation",
    titleBn: "পেমেন্ট ও অর্ডার নিশ্চিতকরণ",
    desc: "Sample approve হলে payment process শুরু হয়। সাধারণত 30% advance + 70% before shipping। Bank transfer, bKash, বা SSLCommerz-এ pay করুন।",
    details: [
      "Pro-forma invoice issue",
      "30% advance payment",
      "Order confirmation to supplier",
      "Production start notification",
    ],
  },
  {
    icon: Eye,
    step: "05",
    title: "Production Monitoring",
    titleBn: "প্রোডাকশন মনিটরিং",
    desc: "প্রোডাকশন চলাকালীন আমরা regular update দিই। Factory visit, photo update, এবং progress report — আপনি সবসময় জানবেন কী হচ্ছে।",
    details: [
      "Weekly production update",
      "Factory visit (on request)",
      "Photo/video documentation",
      "Any issue — immediate notification",
    ],
  },
  {
    icon: ShieldCheck,
    step: "06",
    title: "Quality Inspection",
    titleBn: "কোয়ালিটি ইন্সপেকশন",
    desc: "শিপিং-এর আগে final QC inspection। AQL sampling, defect check, packaging verification — everything documented।",
    details: [
      "Pre-shipment inspection",
      "AQL sampling check",
      "Defect documentation with photos",
      "QC report delivery",
    ],
  },
  {
    icon: Truck,
    step: "07",
    title: "Shipping, Customs & Delivery",
    titleBn: "শিপিং, কাস্টমস ও ডেলিভারি",
    desc: "QC pass হলে shipping শুরু। Sea/Air freight — আপনার পছন্দমতো। Bangladesh customs clearance আমরা handle করি। Door-to-door delivery!",
    details: [
      "Shipping method: Sea (20-35 days) / Air (5-10 days)",
      "Real-time tracking number",
      "Bangladesh customs clearance",
      "Door-to-door delivery",
    ],
  },
];

const documents = [
  "Commercial Invoice",
  "Packing List",
  "Bill of Lading (BL) / Air Waybill (AWB)",
  "Certificate of Origin (CO)",
  "IRC (Import Registration Certificate) — আপনার",
  "TIN Certificate — আপনার",
  "LC / TT payment proof",
  "Insurance Certificate (if applicable)",
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">HOW IT WORKS</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            কীভাবে <em className="italic text-gold">কাজ করি</em>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            ৭টি সহজ ধাপে China থেকে Bangladesh-এ পণ্য আনুন — সম্পূর্ণ
            hassle-free!
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-red via-gold to-red/30" />

          <div className="space-y-8">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.step} className="relative flex gap-6">
                  {/* Timeline dot */}
                  <div className="hidden md:flex flex-col items-center">
                    <div className="w-16 h-16 bg-navy border-2 border-gold/30 rounded-2xl flex items-center justify-center shrink-0 z-10">
                      <Icon className="text-gold" size={24} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-navy/50 border border-white/5 rounded-2xl p-6 md:p-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-2 py-1 bg-red/10 rounded text-xs font-mono text-red font-bold">
                        STEP {step.step}
                      </span>
                      <span className="text-xs font-mono text-gold/70">
                        {step.title}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2">
                      {step.titleBn}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-4">
                      {step.desc}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-2">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 shrink-0" />
                          <span className="text-xs text-muted">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Documents Section */}
        <div className="mt-20 bg-navy/50 border border-white/5 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="text-gold" size={24} />
            <h2 className="text-xl font-bold text-white">
              Import-এর জন্য প্রয়োজনীয় Documents
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {documents.map((doc, i) => (
              <div key={doc} className="flex items-start gap-2">
                <span className="text-xs font-mono text-gold/70 w-5 shrink-0">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                <span className="text-sm text-muted">{doc}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted/70 mt-4 border-t border-white/5 pt-4">
            * IRC ও TIN certificate ব্যবসায়িক import-এর জন্য প্রয়োজন। ব্যক্তিগত
            ছোট order-এ সাধারণত লাগে না।
          </p>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red hover:bg-red-dim text-white rounded-md text-sm font-medium transition-all group"
          >
            আজই শুরু করুন — ফ্রি Quote নিন
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
