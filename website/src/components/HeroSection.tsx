"use client";

import Link from "next/link";
import { ArrowRight, Package, Truck, ShieldCheck, TrendingUp } from "lucide-react";

const stats = [
  { value: "500+", label: "Shipments Completed", labelBn: "সফল শিপমেন্ট" },
  { value: "300+", label: "Happy Clients", labelBn: "সন্তুষ্ট ক্লায়েন্ট" },
  { value: "98%", label: "On-Time Delivery", labelBn: "সময়মত ডেলিভারি" },
];

const categories = [
  { icon: "⚡", label: "Electronics & Gadgets", labelBn: "ইলেকট্রনিক্স ও গ্যাজেট" },
  { icon: "👗", label: "Fashion & Clothing", labelBn: "ফ্যাশন ও পোশাক" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-navy to-black" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs font-mono text-muted">TRUSTED CHINA SOURCING PARTNER</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1]">
              <span className="text-white">China থেকে</span>
              <br />
              <span className="text-white">আপনার </span>
              <em className="text-gold not-italic">দোরগোড়ায়</em>
            </h1>

            <p className="text-lg text-muted max-w-lg leading-relaxed">
              Electronics, Fashion সহ যেকোনো পণ্য China থেকে সরাসরি Bangladesh-এ
              আনুন — সাশ্রয়ী মূল্যে, নিরাপদে, সময়মতো।
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/get-quote"
                className="inline-flex items-center gap-2 px-8 py-4 bg-red hover:bg-red-dim text-white rounded-md text-sm font-medium transition-all group"
              >
                ফ্রি Quote নিন
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 px-8 py-4 border border-white/10 hover:border-gold/30 text-white rounded-md text-sm font-medium transition-all hover:text-gold"
              >
                কীভাবে কাজ করি
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-6 border-t border-white/5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-gold">{stat.value}</p>
                  <p className="text-xs text-muted font-mono">{stat.labelBn}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating Cards */}
          <div className="relative hidden lg:block">
            <div className="relative h-[500px]">
              {/* Route Animation */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full max-w-md">
                  {/* China */}
                  <div className="absolute top-0 left-0 px-4 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
                    <span className="text-2xl">🇨🇳</span>
                    <p className="text-xs font-mono text-gold mt-1">GUANGZHOU</p>
                    <p className="text-xs text-muted">China Office</p>
                  </div>

                  {/* Animated dots line */}
                  <svg className="absolute top-16 left-20 w-60 h-40" viewBox="0 0 240 160">
                    <path
                      d="M0,0 Q120,80 240,160"
                      fill="none"
                      stroke="rgba(212,168,67,0.3)"
                      strokeWidth="2"
                      strokeDasharray="8 4"
                    >
                      <animate
                        attributeName="stroke-dashoffset"
                        values="0;-24"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </path>
                    <circle r="4" fill="#D4A843">
                      <animateMotion dur="3s" repeatCount="indefinite">
                        <mpath xlinkHref="#routePath" />
                      </animateMotion>
                    </circle>
                    <path id="routePath" d="M0,0 Q120,80 240,160" fill="none" />
                  </svg>

                  {/* Bangladesh */}
                  <div className="absolute bottom-0 right-0 px-4 py-3 bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
                    <span className="text-2xl">🇧🇩</span>
                    <p className="text-xs font-mono text-gold mt-1">DHAKA</p>
                    <p className="text-xs text-muted">Bangladesh Office</p>
                  </div>

                  {/* Floating Category Cards */}
                  {categories.map((cat, i) => (
                    <div
                      key={cat.label}
                      className={`absolute ${
                        i === 0 ? "top-8 right-0" : "bottom-16 left-0"
                      } px-4 py-3 bg-deep/80 border border-border-gold rounded-xl backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] cursor-pointer`}
                      style={{ animation: `fadeUp 0.6s ease ${0.3 + i * 0.2}s both` }}
                    >
                      <span className="text-2xl">{cat.icon}</span>
                      <p className="text-sm text-white mt-1">{cat.labelBn}</p>
                      <p className="text-xs text-muted">{cat.label}</p>
                    </div>
                  ))}

                  {/* Package icon floating */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="w-16 h-16 bg-red/10 border border-red/20 rounded-2xl flex items-center justify-center animate-pulse">
                      <Package className="text-red" size={28} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
