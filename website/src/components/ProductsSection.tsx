"use client";

import { useState } from "react";
import { useScrollReveal } from "@/lib/hooks";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const electronicsProducts = [
  { name: "Smartphones & Accessories", nameBn: "স্মার্টফোন ও এক্সেসরিজ", image: "📱" },
  { name: "LED Lights & Fixtures", nameBn: "LED লাইট ও ফিক্সচার", image: "💡" },
  { name: "Power Banks & Chargers", nameBn: "পাওয়ার ব্যাংক ও চার্জার", image: "🔋" },
  { name: "Bluetooth Speakers", nameBn: "ব্লুটুথ স্পিকার", image: "🔊" },
  { name: "Smart Watches", nameBn: "স্মার্ট ওয়াচ", image: "⌚" },
  { name: "Earbuds & Headphones", nameBn: "ইয়ারবাড ও হেডফোন", image: "🎧" },
  { name: "Security Cameras", nameBn: "সিকিউরিটি ক্যামেরা", image: "📷" },
  { name: "Computer Accessories", nameBn: "কম্পিউটার এক্সেসরিজ", image: "🖥️" },
];

const fashionProducts = [
  { name: "Men's Clothing", nameBn: "পুরুষদের পোশাক", image: "👔" },
  { name: "Women's Fashion", nameBn: "মহিলাদের ফ্যাশন", image: "👗" },
  { name: "Shoes & Sneakers", nameBn: "জুতা ও স্নিকার্স", image: "👟" },
  { name: "Bags & Backpacks", nameBn: "ব্যাগ ও ব্যাকপ্যাক", image: "🎒" },
  { name: "Jewelry & Accessories", nameBn: "জুয়েলারি ও এক্সেসরিজ", image: "💍" },
  { name: "Sunglasses", nameBn: "সানগ্লাস", image: "🕶️" },
  { name: "Watches (Fashion)", nameBn: "ফ্যাশন ওয়াচ", image: "⏱️" },
  { name: "Gym & Sportswear", nameBn: "জিম ও স্পোর্টসওয়্যার", image: "🏋️" },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState<"electronics" | "fashion">("electronics");
  const { ref, isVisible } = useScrollReveal();

  const products = activeTab === "electronics" ? electronicsProducts : fashionProducts;

  return (
    <section ref={ref} className="py-24 bg-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">POPULAR PRODUCTS</div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            জনপ্রিয় <em className="italic text-gold">পণ্যসমূহ</em>
          </h2>
          <p className="text-lg text-muted">
            আমরা যেসব ক্যাটাগরির পণ্য source করি
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab("electronics")}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === "electronics"
                ? "bg-red text-white"
                : "bg-white/5 text-muted hover:text-white border border-white/10"
            }`}
          >
            ⚡ Electronics
          </button>
          <button
            onClick={() => setActiveTab("fashion")}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              activeTab === "fashion"
                ? "bg-red text-white"
                : "bg-white/5 text-muted hover:text-white border border-white/10"
            }`}
          >
            👗 Fashion
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product, i) => (
            <div
              key={product.name}
              className={`p-5 bg-black/40 border border-white/[0.07] rounded-xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] group cursor-pointer text-center ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 80}ms`, transitionDuration: "500ms" }}
            >
              <div className="text-4xl mb-3">{product.image}</div>
              <h4 className="text-sm font-medium text-white group-hover:text-gold transition-colors">
                {product.nameBn}
              </h4>
              <p className="text-xs text-muted mt-1">{product.name}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3 border border-white/10 hover:border-gold/30 text-white hover:text-gold rounded-md text-sm transition-all"
          >
            সব পণ্য দেখুন
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
