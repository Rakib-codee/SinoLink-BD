"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">CONTACT US</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            যোগাযোগ <em className="italic text-gold">করুন</em>
          </h1>
          <p className="text-lg text-muted">
            আমাদের সাথে কথা বলুন — আমরা সবসময় আপনার পাশে
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Contact Info */}
          <div className="space-y-6">
            {/* Bangladesh Office */}
            <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
              <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                🇧🇩 Bangladesh Office
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-muted">Dhaka, Bangladesh</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold shrink-0" />
                  <span className="text-sm text-muted">+880 1XXX-XXXXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-gold shrink-0" />
                  <span className="text-sm text-muted">info@sinolinkbd.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-gold shrink-0" />
                  <span className="text-sm text-muted">
                    সোম — শনি: সকাল ১০টা — রাত ১০টা
                  </span>
                </div>
              </div>
            </div>

            {/* China Office */}
            <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
              <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                🇨🇳 China Office
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin size={18} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-sm text-muted">
                    Guangzhou, Guangdong, China
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-gold shrink-0" />
                  <span className="text-sm text-muted">+86 XXX XXXX XXXX</span>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle size={18} className="text-gold shrink-0" />
                  <span className="text-sm text-muted">WeChat: sinolinkbd</span>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-5 bg-whatsapp/10 border border-whatsapp/20 rounded-2xl hover:bg-whatsapp/20 transition-colors"
            >
              <div className="w-12 h-12 bg-whatsapp rounded-full flex items-center justify-center shrink-0">
                <MessageCircle size={24} className="text-white" />
              </div>
              <div>
                <p className="text-white font-medium text-sm">
                  WhatsApp-এ মেসেজ করুন
                </p>
                <p className="text-muted text-xs">
                  দ্রুত response পেতে WhatsApp ব্যবহার করুন
                </p>
              </div>
            </a>

            {/* Map */}
            <div className="bg-navy/50 border border-white/5 rounded-2xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233668.38703692693!2d90.27923710646989!3d23.780573258035957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563b149dfa103!2sDhaka!5e0!3m2!1sen!2sbd!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SinoLink BD Office Location"
              />
            </div>
          </div>

          {/* Right — Contact Form */}
          <div>
            {submitted ? (
              <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="text-green-500" size={28} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  মেসেজ পাঠানো হয়েছে!
                </h3>
                <p className="text-muted text-sm">
                  আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ধন্যবাদ!
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-navy/50 border border-white/5 rounded-2xl p-8 space-y-5"
              >
                <h3 className="text-lg font-bold text-white mb-2">
                  মেসেজ পাঠান
                </h3>

                <div>
                  <label className="block text-sm text-muted mb-1.5">নাম</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors"
                    placeholder="আপনার নাম"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1.5">ফোন</label>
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
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">মেসেজ</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white text-sm focus:border-gold/50 focus:outline-none transition-colors resize-none"
                    placeholder="আপনার মেসেজ লিখুন..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-red hover:bg-red-dim disabled:opacity-50 text-white rounded-lg text-sm font-medium transition-all"
                >
                  {loading ? (
                    <span className="animate-spin w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                  ) : (
                    <>
                      <Send size={16} /> মেসেজ পাঠান
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
