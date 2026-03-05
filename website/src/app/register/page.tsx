"use client";

import { useState } from "react";
import Link from "next/link";
import { UserPlus, Eye, EyeOff } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    company: "",
    type: "B2C" as "B2B" | "B2C",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setSuccess(true);
      } else {
        setError(data.error || "Registration failed");
      }
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 pb-16">
        <div className="w-full max-w-md px-4 text-center">
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-8">
            <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserPlus className="text-green-500" size={28} />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              রেজিস্ট্রেশন সম্পন্ন!
            </h2>
            <p className="text-muted text-sm mb-6">
              আপনার অ্যাকাউন্ট তৈরি হয়েছে। এখন লগইন করুন।
            </p>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
            >
              লগইন করুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-16">
      <div className="w-full max-w-md px-4">
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-8">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <UserPlus className="text-gold" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-white">রেজিস্টার করুন</h1>
            <p className="text-sm text-muted mt-1">
              নতুন অ্যাকাউন্ট তৈরি করুন
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red/10 border border-red/20 rounded-lg text-sm text-red">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-muted mb-1.5">পুরো নাম</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="আপনার নাম"
              />
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">ইমেইল</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">ফোন নম্বর</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                placeholder="+880 1XXX-XXXXXX"
              />
            </div>

            <div>
              <label className="block text-sm text-muted mb-1.5">ক্রেতার ধরন</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="B2C"
                    checked={form.type === "B2C"}
                    onChange={(e) => setForm({ ...form, type: e.target.value as "B2B" | "B2C" })}
                    className="accent-red"
                  />
                  <span className="text-sm text-white">ব্যক্তিগত (B2C)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="B2B"
                    checked={form.type === "B2B"}
                    onChange={(e) => setForm({ ...form, type: e.target.value as "B2B" | "B2C" })}
                    className="accent-red"
                  />
                  <span className="text-sm text-white">ব্যবসায়ী (B2B)</span>
                </label>
              </div>
            </div>

            {form.type === "B2B" && (
              <div>
                <label className="block text-sm text-muted mb-1.5">
                  কোম্পানির নাম
                </label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="আপনার কোম্পানির নাম"
                />
              </div>
            )}

            <div>
              <label className="block text-sm text-muted mb-1.5">পাসওয়ার্ড</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full px-4 py-3 pr-10 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                  placeholder="কমপক্ষে ৬ অক্ষর"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red hover:bg-red-dim disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-all"
            >
              {loading ? (
                <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
              ) : (
                "রেজিস্টার"
              )}
            </button>
          </form>

          <p className="text-center text-sm text-muted mt-6">
            অ্যাকাউন্ট আছে?{" "}
            <Link href="/login" className="text-gold hover:underline">
              লগইন করুন
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
