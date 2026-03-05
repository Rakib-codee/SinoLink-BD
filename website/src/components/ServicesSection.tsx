"use client";

import { useScrollReveal } from "@/lib/hooks";
import { Search, ShoppingBag, ShieldCheck, Truck, FileSearch, Package } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Search,
    title: "B2B Bulk Sourcing",
    titleBn: "বিটুবি বাল্ক সোর্সিং",
    desc: "Supplier খোঁজা, negotiation, sample arrangement — bulk order-এর জন্য সম্পূর্ণ সাপোর্ট।",
  },
  {
    icon: ShoppingBag,
    title: "B2C Personal Shopping",
    titleBn: "ব্যক্তিগত শপিং",
    desc: "ব্যক্তিগত অর্ডারে China থেকে পণ্য কিনুন — ছোট quantity-তেও।",
  },
  {
    icon: ShieldCheck,
    title: "Quality Inspection",
    titleBn: "কোয়ালিটি ইন্সপেকশন",
    desc: "Factory visit, video inspection, AQL checking — quality assured ডেলিভারি।",
  },
  {
    icon: Truck,
    title: "Freight & Customs",
    titleBn: "শিপিং ও কাস্টমস",
    desc: "Sea/Air freight + Bangladesh customs clearance — হ্যাসেল-ফ্রি ডেলিভারি।",
  },
  {
    icon: FileSearch,
    title: "Product Research",
    titleBn: "পণ্য গবেষণা",
    desc: "Best supplier, best price — বিস্তারিত research report পান।",
  },
  {
    icon: Package,
    title: "Consolidation",
    titleBn: "কনসলিডেশন",
    desc: "একাধিক supplier থেকে পণ্য একটি shipment-এ consolidate করা।",
  },
];

export default function ServicesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">OUR SERVICES</div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            আমাদের <em className="italic text-gold">সেবাসমূহ</em>
          </h2>
          <p className="text-lg text-muted">
            China sourcing-এর সব ধরনের সমাধান এক জায়গায়
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`p-6 bg-navy/50 border border-white/[0.07] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] group cursor-pointer ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms`, transitionDuration: "600ms" }}
              >
                <div className="w-12 h-12 bg-red/10 group-hover:bg-red/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <Icon className="text-red group-hover:text-gold transition-colors" size={24} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-gold transition-colors">
                  {service.titleBn}
                </h3>
                <p className="text-xs font-mono text-gold/70 mb-3">{service.title}</p>
                <p className="text-sm text-muted leading-relaxed">{service.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-gold/30 text-white hover:text-gold rounded-md text-sm transition-all"
          >
            সব সেবা দেখুন →
          </Link>
        </div>
      </div>
    </section>
  );
}
