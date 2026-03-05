"use client";

import { useScrollReveal } from "@/lib/hooks";
import { Search, FileCheck, ShieldCheck, Truck } from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Inquiry",
    titleBn: "চাহিদা জানান",
    desc: "আপনার পণ্যের চাহিদা জানান — WhatsApp বা ফর্মের মাধ্যমে।",
  },
  {
    icon: FileCheck,
    step: "02",
    title: "Sourcing",
    titleBn: "সোর্সিং ও কোটেশন",
    desc: "৪৮ ঘণ্টার মধ্যে সেরা supplier খুঁজে quotation পাঠাই।",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "QC & Inspection",
    titleBn: "কোয়ালিটি চেক",
    desc: "Factory visit বা video inspection করে quality নিশ্চিত করি।",
  },
  {
    icon: Truck,
    step: "04",
    title: "Delivery",
    titleBn: "শিপিং ও ডেলিভারি",
    desc: "Sea/Air freight + Bangladesh customs clearance — আপনার দোরগোড়ায়।",
  },
];

export default function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 bg-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">HOW IT WORKS</div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            আমরা কীভাবে <em className="italic text-gold">কাজ করি</em>
          </h2>
          <p className="text-lg text-muted">
            ৪টি সহজ স্টেপে China থেকে পণ্য আনুন
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className={`relative p-6 bg-black/40 border border-white/[0.07] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 150}ms`, transitionDuration: "600ms" }}
              >
                {/* Step number */}
                <div className="absolute -top-3 -left-3 w-8 h-8 bg-red rounded-lg flex items-center justify-center text-white text-xs font-mono font-bold">
                  {step.step}
                </div>

                <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="text-gold" size={24} />
                </div>

                <h3 className="text-lg font-semibold text-white mb-1">
                  {step.titleBn}
                </h3>
                <p className="text-xs font-mono text-gold mb-2">{step.title}</p>
                <p className="text-sm text-muted">{step.desc}</p>

                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 border-t border-dashed border-gold/30" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
