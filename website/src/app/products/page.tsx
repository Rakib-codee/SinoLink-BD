"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

const categories = [
  {
    id: "electronics",
    name: "Electronics & Gadgets",
    nameBn: "ইলেকট্রনিক্স ও গ্যাজেট",
    icon: "⚡",
    subcategories: [
      { name: "Smartphones & Accessories", nameBn: "স্মার্টফোন ও এক্সেসরিজ", examples: "iPhone case, screen protector, charger" },
      { name: "LED Lights & Fixtures", nameBn: "LED লাইট ও ফিক্সচার", examples: "Strip light, bulb, panel light" },
      { name: "Power Banks & Chargers", nameBn: "পাওয়ার ব্যাংক ও চার্জার", examples: "20000mAh power bank, fast charger" },
      { name: "Bluetooth Speakers & Audio", nameBn: "ব্লুটুথ স্পিকার ও অডিও", examples: "Portable speaker, soundbar" },
      { name: "Smart Watches & Wearables", nameBn: "স্মার্ট ওয়াচ ও ওয়্যারেবল", examples: "Fitness band, smart watch" },
      { name: "Earbuds & Headphones", nameBn: "ইয়ারবাড ও হেডফোন", examples: "TWS earbuds, ANC headphone" },
      { name: "Security & CCTV", nameBn: "সিকিউরিটি ক্যামেরা", examples: "IP camera, DVR system" },
      { name: "Computer Peripherals", nameBn: "কম্পিউটার পেরিফেরাল", examples: "Keyboard, mouse, webcam" },
      { name: "Home Appliances", nameBn: "ঘরোয়া যন্ত্রপাতি", examples: "Air purifier, vacuum cleaner" },
      { name: "Drones & RC", nameBn: "ড্রোন ও আরসি", examples: "Camera drone, RC car" },
    ],
  },
  {
    id: "fashion",
    name: "Fashion & Clothing",
    nameBn: "ফ্যাশন ও পোশাক",
    icon: "👗",
    subcategories: [
      { name: "Men's Clothing", nameBn: "পুরুষদের পোশাক", examples: "T-shirt, shirt, jacket" },
      { name: "Women's Fashion", nameBn: "মহিলাদের ফ্যাশন", examples: "Dress, kurti, hijab" },
      { name: "Shoes & Sneakers", nameBn: "জুতা ও স্নিকার্স", examples: "Sports shoes, casual shoes" },
      { name: "Bags & Backpacks", nameBn: "ব্যাগ ও ব্যাকপ্যাক", examples: "Laptop bag, travel backpack" },
      { name: "Jewelry & Accessories", nameBn: "জুয়েলারি ও এক্সেসরিজ", examples: "Necklace, bracelet, ring" },
      { name: "Sunglasses & Eyewear", nameBn: "সানগ্লাস ও আইওয়্যার", examples: "Polarized sunglasses, blue light glasses" },
      { name: "Watches", nameBn: "ঘড়ি", examples: "Fashion watch, luxury replica" },
      { name: "Gym & Sportswear", nameBn: "জিম ও স্পোর্টসওয়্যার", examples: "Gym shorts, yoga pants, sports bra" },
      { name: "Kids' Clothing", nameBn: "শিশুদের পোশাক", examples: "Baby clothes, school uniform" },
      { name: "Fabrics & Materials", nameBn: "কাপড় ও ম্যাটেরিয়াল", examples: "Cotton fabric, embroidery lace" },
    ],
  },
];

type FilterType = "all" | "electronics" | "fashion";

export default function ProductsPage() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered =
    filter === "all"
      ? categories
      : categories.filter((c) => c.id === filter);

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">PRODUCT CATEGORIES</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            আমরা যা <em className="italic text-gold">Source করি</em>
          </h1>
          <p className="text-lg text-muted">
            Electronics থেকে Fashion — China-র সেরা পণ্যসমূহ
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex justify-center gap-2 mb-12">
          {(["all", "electronics", "fashion"] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                filter === f
                  ? "bg-red text-white"
                  : "bg-white/5 text-muted hover:text-white border border-white/10"
              }`}
            >
              {f === "all" ? "সব" : f === "electronics" ? "⚡ Electronics" : "👗 Fashion"}
            </button>
          ))}
        </div>

        {/* Categories */}
        <div className="space-y-8">
          {filtered.map((cat) => (
            <div key={cat.id} className="bg-navy/50 border border-white/5 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-white/5 flex items-center gap-4">
                <span className="text-3xl">{cat.icon}</span>
                <div>
                  <h2 className="text-xl font-bold text-white">{cat.nameBn}</h2>
                  <p className="text-sm font-mono text-gold/70">{cat.name}</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
                {cat.subcategories.map((sub) => (
                  <div
                    key={sub.name}
                    className="bg-navy/80 p-5 group hover:bg-navy transition-colors"
                  >
                    <h3 className="text-sm font-medium text-white group-hover:text-gold transition-colors">
                      {sub.nameBn}
                    </h3>
                    <p className="text-xs text-muted mt-1 font-mono">{sub.name}</p>
                    <p className="text-xs text-muted/70 mt-2">e.g. {sub.examples}</p>
                    <Link
                      href={`/get-quote?product=${encodeURIComponent(sub.name)}`}
                      className="inline-flex items-center gap-1 text-xs text-gold/70 hover:text-gold mt-3 transition-colors"
                    >
                      Source This <ArrowRight size={12} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Don't See Your Product CTA */}
        <div className="mt-16 text-center bg-navy/50 border border-white/5 rounded-2xl p-10">
          <h3 className="text-xl font-bold text-white mb-2">
            আপনার পণ্য খুঁজে পাচ্ছেন না?
          </h3>
          <p className="text-muted text-sm mb-6">
            চিন্তার কিছু নেই! আমরা প্রায় সব ধরনের পণ্য source করতে পারি।
            আমাদের জানান আপনার কী দরকার।
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/get-quote"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
            >
              আমাদের জানান <ArrowRight size={14} />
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
