"use client";

import { useScrollReveal } from "@/lib/hooks";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "মো. রাশেদ করিম",
    role: "Electronics Importer, Dhaka",
    rating: 5,
    text: "SinoLink BD-এর সাথে কাজ করে অনেক সন্তুষ্ট। তাদের sourcing speed অসাধারণ — ৪৮ ঘণ্টায় quotation পেয়ে গেছি। Quality inspection-এর video report পেয়ে confident ছিলাম। Highly recommended!",
  },
  {
    name: "ফাতিমা আক্তার",
    role: "Fashion Boutique Owner, Chittagong",
    rating: 5,
    text: "আমি China থেকে women's clothing import করি। SinoLink BD সবচেয়ে ভালো supplier খুঁজে দিয়েছে এবং customs clearance-ও handle করেছে। Hassle-free experience!",
  },
  {
    name: "আরিফ হোসেন",
    role: "Individual Buyer",
    rating: 5,
    text: "ছোট quantity-তেও order করতে পেরেছি। WhatsApp-এ সবসময় response পেয়েছি। Sea freight-এ cost অনেক কম পড়েছে। ধন্যবাদ SinoLink BD!",
  },
];

export default function TestimonialsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 bg-navy relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">TESTIMONIALS</div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            ক্লায়েন্টরা কী <em className="italic text-gold">বলেন</em>
          </h2>
          <p className="text-lg text-muted">আমাদের সন্তুষ্ট ক্লায়েন্টদের কিছু মতামত</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`p-6 bg-black/40 border border-white/[0.07] rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)] ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${i * 150}ms`, transitionDuration: "600ms" }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={16} className="text-gold fill-gold" />
                ))}
              </div>

              <p className="text-sm text-muted leading-relaxed mb-6">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className="w-10 h-10 bg-red/10 rounded-full flex items-center justify-center text-red font-bold text-sm">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm text-white font-medium">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
