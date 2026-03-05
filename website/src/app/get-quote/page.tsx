"use client";

import { useState } from "react";
import { Send, Upload, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

interface FormData {
  name: string;
  phone: string;
  email: string;
  customerType: "individual" | "business";
  productName: string;
  productDescription: string;
  productLink: string;
  quantity: string;
  budgetPerUnit: string;
  currency: "BDT" | "USD";
  deadline: string;
  shippingPreference: "sea" | "air" | "any";
  notes: string;
}

const initialForm: FormData = {
  name: "",
  phone: "",
  email: "",
  customerType: "individual",
  productName: "",
  productDescription: "",
  productLink: "",
  quantity: "",
  budgetPerUnit: "",
  currency: "BDT",
  deadline: "",
  shippingPreference: "any",
  notes: "",
};

export default function GetQuotePage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-16">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-500" size={40} />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4">ধন্যবাদ!</h1>
          <p className="text-muted text-lg mb-2">আপনার inquiry সফলভাবে পাঠানো হয়েছে।</p>
          <p className="text-gold font-medium mb-6">
            আমরা ২৪ ঘণ্টার মধ্যে যোগাযোগ করব।
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
          >
            হোম পেজে ফিরে যান
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">GET A QUOTE</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            ফ্রি <em className="italic text-gold">Quote</em> নিন
          </h1>
          <p className="text-lg text-muted">
            আপনার পণ্যের তথ্য দিন — ২৪ ঘণ্টায় quotation পাবেন
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Info */}
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6 space-y-5">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider">
              Personal Information
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  পুরো নাম <span className="text-red">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="আপনার নাম"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  ফোন / WhatsApp <span className="text-red">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="+880 1XXX-XXXXXX"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  ইমেইল <span className="text-red">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">ক্রেতার ধরন</label>
                <div className="flex gap-4 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="customerType"
                      value="individual"
                      checked={form.customerType === "individual"}
                      onChange={handleChange}
                      className="accent-red"
                    />
                    <span className="text-sm text-white">ব্যক্তিগত</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="customerType"
                      value="business"
                      checked={form.customerType === "business"}
                      onChange={handleChange}
                      className="accent-red"
                    />
                    <span className="text-sm text-white">ব্যবসায়ী</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6 space-y-5">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider">
              Product Information
            </h3>

            <div>
              <label className="block text-sm text-muted mb-1.5">
                পণ্যের নাম <span className="text-red">*</span>
              </label>
              <input
                type="text"
                name="productName"
                value={form.productName}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="যেমন: Bluetooth Earbuds, T-shirt, LED Light"
              />
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">
                পণ্যের বিবরণ
              </label>
              <textarea
                name="productDescription"
                value={form.productDescription}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors resize-none"
                placeholder="Color, size, material, feature — যতটুকু সম্ভব বিস্তারিত লিখুন"
              />
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">
                পণ্যের ছবি আপলোড (ঐচ্ছিক)
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="productImage"
                />
                <label
                  htmlFor="productImage"
                  className="flex items-center gap-3 px-4 py-3 bg-black/40 border border-dashed border-white/10 rounded-lg cursor-pointer hover:border-gold/30 transition-colors"
                >
                  <Upload size={18} className="text-muted" />
                  <span className="text-sm text-muted">
                    {imageFile ? imageFile.name : "ছবি বাছাই করুন (Max 5MB)"}
                  </span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">
                Alibaba/1688 Product Link (ঐচ্ছিক)
              </label>
              <input
                type="url"
                name="productLink"
                value={form.productLink}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="https://www.alibaba.com/..."
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">পরিমাণ</label>
                <input
                  type="number"
                  name="quantity"
                  value={form.quantity}
                  onChange={handleChange}
                  min="1"
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="100"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  বাজেট (প্রতি ইউনিট)
                </label>
                <input
                  type="number"
                  name="budgetPerUnit"
                  value={form.budgetPerUnit}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="500"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">মুদ্রা</label>
                <select
                  name="currency"
                  value={form.currency}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                >
                  <option value="BDT">৳ BDT</option>
                  <option value="USD">$ USD</option>
                </select>
              </div>
            </div>
          </div>

          {/* Shipping & Extra */}
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6 space-y-5">
            <h3 className="text-sm font-mono text-gold uppercase tracking-wider">
              Shipping & Additional
            </h3>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">ডেডলাইন</label>
                <input
                  type="date"
                  name="deadline"
                  value={form.deadline}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  শিপিং পছন্দ
                </label>
                <select
                  name="shippingPreference"
                  value={form.shippingPreference}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                >
                  <option value="any">যেকোনো</option>
                  <option value="sea">Sea Freight (সাশ্রয়ী)</option>
                  <option value="air">Air Freight (দ্রুত)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">
                অতিরিক্ত নোট
              </label>
              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors resize-none"
                placeholder="আপনার যেকোনো অতিরিক্ত তথ্য বা প্রশ্ন..."
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-red hover:bg-red-dim disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-all"
          >
            {loading ? (
              <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
            ) : (
              <>
                <Send size={16} />
                Quote Request পাঠান
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
