import Link from "next/link";
import { MessageCircle, ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-red/10 via-black to-red/10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-red/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">GET STARTED</div>
        <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-4 leading-tight">
          আজই <em className="italic text-gold">Free Quote</em> নিন
        </h2>
        <p className="text-muted max-w-xl mx-auto mb-8">
          China থেকে পণ্য আনতে চান? আমাদের জানান — ২৪ ঘণ্টার মধ্যে quotation পাবেন।
          কোনো obligation নেই, সম্পূর্ণ ফ্রি!
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red hover:bg-red-dim text-white rounded-md text-sm font-medium transition-all group"
          >
            ফ্রি Quote ফর্ম
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href="https://wa.me/8801XXXXXXXXX?text=%E0%A6%86%E0%A6%B8%E0%A6%B8%E0%A6%BE%E0%A6%B2%E0%A6%BE%E0%A6%AE%E0%A7%81%20%E0%A6%86%E0%A6%B2%E0%A6%BE%E0%A6%87%E0%A6%95%E0%A7%81%E0%A6%AE!%20Quote%20%E0%A6%A8%E0%A6%BF%E0%A6%A4%E0%A7%87%20%E0%A6%9A%E0%A6%BE%E0%A6%87%E0%A5%A4"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-whatsapp hover:opacity-90 text-white rounded-md text-sm font-medium transition-all"
          >
            <MessageCircle size={18} />
            WhatsApp-এ মেসেজ করুন
          </a>
        </div>
      </div>
    </section>
  );
}
