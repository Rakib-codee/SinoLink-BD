"use client";

import { useCountUp, useScrollReveal } from "@/lib/hooks";
import { Shield, Clock, Globe, HeadphonesIcon, DollarSign, Users } from "lucide-react";

const trustPoints = [
  { icon: Shield, label: "100% নির্ভরযোগ্য", desc: "বিশ্বস্ত supplier network" },
  { icon: Clock, label: "48 ঘণ্টায় Quotation", desc: "দ্রুত response time" },
  { icon: Globe, label: "China + BD Office", desc: "দুই দেশে সরাসরি উপস্থিতি" },
  { icon: HeadphonesIcon, label: "24/7 Support", desc: "WhatsApp-এ সবসময় পাবেন" },
  { icon: DollarSign, label: "স্বচ্ছ মূল্য", desc: "কোনো hidden charge নেই" },
  { icon: Users, label: "B2B + B2C", desc: "ব্যবসা ও ব্যক্তিগত — সবার জন্য" },
];

function StatCounter({ end, suffix, label }: { end: number; suffix: string; label: string }) {
  const { count, ref } = useCountUp(end, 2000);
  return (
    <div ref={ref} className="text-center">
      <p className="text-4xl sm:text-5xl font-bold text-gold">
        {count}
        {suffix}
      </p>
      <p className="text-sm text-muted mt-1">{label}</p>
    </div>
  );
}

export default function WhyChooseUsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">WHY CHOOSE US</div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            কেন <em className="italic text-gold">SinoLink BD?</em>
          </h2>
          <p className="text-lg text-muted">আমাদের যা আলাদা করে</p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-16 py-10 border-y border-white/5">
          <StatCounter end={500} suffix="+" label="সফল শিপমেন্ট" />
          <StatCounter end={300} suffix="+" label="সন্তুষ্ট ক্লায়েন্ট" />
          <StatCounter end={98} suffix="%" label="সময়মত ডেলিভারি" />
          <StatCounter end={5} suffix="+" label="বছরের অভিজ্ঞতা" />
        </div>

        {/* Trust Points */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trustPoints.map((point, i) => {
            const Icon = point.icon;
            return (
              <div
                key={point.label}
                className={`flex items-start gap-4 p-5 bg-navy/50 border border-white/[0.07] rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 100}ms`, transitionDuration: "600ms" }}
              >
                <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center shrink-0">
                  <Icon className="text-gold" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">{point.label}</h4>
                  <p className="text-muted text-xs mt-1">{point.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
