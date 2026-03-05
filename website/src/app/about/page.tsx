import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Award, Handshake, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | SinoLink BD",
  description:
    "SinoLink BD সম্পর্কে জানুন — আমাদের গল্প, টিম, এবং মিশন।",
};

const team = {
  china: [
    { name: "Li Wei", role: "Head of Sourcing", roleBn: "সোর্সিং প্রধান" },
    { name: "Zhang Mei", role: "QC Manager", roleBn: "কোয়ালিটি ম্যানেজার" },
    { name: "Wang Jun", role: "Logistics Coordinator", roleBn: "লজিস্টিক্স কো-অর্ডিনেটর" },
  ],
  bangladesh: [
    { name: "মো. রাকিব হাসান", role: "Founder & CEO", roleBn: "প্রতিষ্ঠাতা ও সিইও" },
    { name: "ফাহিম আহমেদ", role: "Operations Manager", roleBn: "অপারেশনস ম্যানেজার" },
    { name: "সাবরিনা তাসনিম", role: "Client Relations", roleBn: "ক্লায়েন্ট রিলেশনস" },
  ],
};

const milestones = [
  { year: "2020", event: "SinoLink BD প্রতিষ্ঠিত হয়" },
  { year: "2021", event: "Guangzhou-তে নিজস্ব office ও warehouse স্থাপন" },
  { year: "2022", event: "100+ ক্লায়েন্ট মাইলস্টোন অর্জন" },
  { year: "2023", event: "Air freight service চালু" },
  { year: "2024", event: "300+ satisfied clients, B2C service launch" },
  { year: "2025", event: "Monthly 50+ shipments, Bangladesh office expansion" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">ABOUT US</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            আমাদের <em className="italic text-gold">সম্পর্কে</em>
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            China-to-Bangladesh sourcing-এ বিশ্বস্ত নাম — SinoLink BD
          </p>
        </div>

        {/* Story */}
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">আমাদের গল্প</h2>
          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              SinoLink BD-এর যাত্রা শুরু হয় ২০২০ সালে, একটি সাধারণ সমস্যার
              সমাধান করতে — বাংলাদেশের ব্যবসায়ী ও ব্যক্তিদের China থেকে
              quality পণ্য আনার ক্ষেত্রে যে কষ্ট হতো, সেটা দূর করা।
            </p>
            <p>
              আমাদের প্রতিষ্ঠাতা নিজে China-তে থাকাকালীন দেখেছেন — অনেক
              Bangladeshi ব্যবসায়ী verified supplier খুঁজে পান না, quality
              নিশ্চিত করতে পারেন না, আর customs clearance-এ আটকে যান।
              SinoLink BD সেই gap পূরণ করতে এসেছে।
            </p>
            <p>
              আজ আমাদের Guangzhou-তে নিজস্ব office ও warehouse আছে, Dhaka-তে
              dedicated operations team আছে, এবং 300+ সন্তুষ্ট ক্লায়েন্ট
              আমাদের সেবায় খুশি।
            </p>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-red/10 rounded-lg flex items-center justify-center">
                <Target className="text-red" size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">আমাদের মিশন</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              বাংলাদেশের প্রতিটি ব্যবসায়ী ও ব্যক্তি যেন সহজে, সাশ্রয়ী মূল্যে,
              এবং নিরাপদে China থেকে quality পণ্য আনতে পারেন — এটাই আমাদের
              লক্ষ্য। Transparency, trust, এবং timely delivery — আমাদের তিনটি
              মূল মূল্যবোধ।
            </p>
          </div>

          <div className="bg-navy/50 border border-white/5 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
                <Eye className="text-gold" size={20} />
              </div>
              <h3 className="text-lg font-bold text-white">আমাদের ভিশন</h3>
            </div>
            <p className="text-sm text-muted leading-relaxed">
              Bangladesh-এর #1 China sourcing partner হওয়া — যেখানে যেকোনো
              পণ্যের sourcing, quality check, shipping, এবং customs
              clearance-এর এক-stop solution পাওয়া যাবে।
            </p>
          </div>
        </div>

        {/* Timeline */}
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 mb-12">
          <h2 className="text-xl font-bold text-white mb-6">আমাদের যাত্রা</h2>
          <div className="space-y-6">
            {milestones.map((m, i) => (
              <div key={m.year} className="flex items-start gap-4">
                <div className="w-16 shrink-0">
                  <span className="text-sm font-mono text-gold font-bold">
                    {m.year}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-red rounded-full mt-2 shrink-0" />
                  <p className="text-sm text-muted">{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <div className="text-center mb-10">
            <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">OUR TEAM</div>
            <h2 className="font-serif text-2xl font-bold text-white mb-2 leading-tight">
              আমাদের <em className="italic text-gold">টিম</em>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Bangladesh Team */}
            <div>
              <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                🇧🇩 Bangladesh Team
              </h3>
              <div className="space-y-3">
                {team.bangladesh.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-4 p-4 bg-navy/50 border border-white/5 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-red/10 rounded-full flex items-center justify-center text-red font-bold">
                      {member.name[0]}
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">
                        {member.name}
                      </p>
                      <p className="text-xs text-muted">{member.roleBn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* China Team */}
            <div>
              <h3 className="text-sm font-mono text-gold uppercase tracking-wider mb-4">
                🇨🇳 China Team
              </h3>
              <div className="space-y-3">
                {team.china.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-4 p-4 bg-navy/50 border border-white/5 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold font-bold">
                      {member.name[0]}
                    </div>
                    <div>
                      <p className="text-sm text-white font-medium">
                        {member.name}
                      </p>
                      <p className="text-xs text-muted">{member.roleBn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="bg-navy/50 border border-white/5 rounded-2xl p-8 mb-12">
          <h2 className="text-xl font-bold text-white mb-6 text-center">
            আমাদের পার্টনার ও স্বীকৃতি
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {["Alibaba Partner", "1688 Verified", "Trade License BD", "Guangzhou Chamber"].map(
              (partner) => (
                <div
                  key={partner}
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-sm text-muted"
                >
                  {partner}
                </div>
              )
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-red hover:bg-red-dim text-white rounded-md text-sm font-medium transition-all group"
          >
            আমাদের সাথে যোগাযোগ করুন
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
