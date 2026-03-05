import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Resources | SinoLink BD",
  description: "China import, sourcing tips, এবং Alibaba/1688 guide — বাংলায়।",
};

const blogPosts = [
  {
    slug: "alibaba-vs-1688",
    title: "Alibaba vs 1688 — কোনটা ভালো?",
    titleEn: "Alibaba vs 1688 — Which is Better?",
    excerpt:
      "দুইটা platform-ই China-র সবচেয়ে বড় B2B marketplace। কিন্তু কোনটা আপনার জন্য ভালো? এই article-এ বিস্তারিত comparison...",
    date: "2025-02-15",
    readTime: "5 min",
    category: "Guide",
  },
  {
    slug: "china-import-requirements",
    title: "China থেকে import করতে কী কী লাগে?",
    titleEn: "Requirements for Importing from China to Bangladesh",
    excerpt:
      "বাংলাদেশে China থেকে পণ্য import করতে কোন কোন documents লাগে, কত customs duty, কীভাবে শুরু করবেন — সব জানুন।",
    date: "2025-02-10",
    readTime: "8 min",
    category: "Import Guide",
  },
  {
    slug: "electronics-customs-duty-2025",
    title: "Electronics Import Customs Duty Bangladesh 2025",
    titleEn: "Electronics Import Customs Duty Bangladesh 2025",
    excerpt:
      "২০২৫ সালে Bangladesh-এ electronics import-এ কত customs duty? HS code, tax rate, এবং exemptions সম্পর্কে জানুন।",
    date: "2025-01-25",
    readTime: "6 min",
    category: "Customs",
  },
  {
    slug: "find-best-supplier",
    title: "কীভাবে ভালো supplier চেনা যায়?",
    titleEn: "How to Find & Verify Good Suppliers in China",
    excerpt:
      "Alibaba-তে অনেক supplier আছে, কিন্তু সবাই reliable না। কীভাবে ভালো সuplier চিনবেন, verify করবেন — এই গাইডে জানুন।",
    date: "2025-01-15",
    readTime: "7 min",
    category: "Sourcing Tips",
  },
  {
    slug: "sea-vs-air-freight",
    title: "Sea Freight vs Air Freight — কোনটা বেছে নেবেন?",
    titleEn: "Sea Freight vs Air Freight Comparison",
    excerpt:
      "Shipping method বাছাই করা confusing হতে পারে। Cost, time, এবং product type অনুযায়ী কোনটা better? বিস্তারিত comparison...",
    date: "2025-01-05",
    readTime: "5 min",
    category: "Shipping",
  },
  {
    slug: "product-inspection-guide",
    title: "Product Inspection কেন জরুরি?",
    titleEn: "Why Product Inspection is Essential",
    excerpt:
      "China থেকে কেনা পণ্য ship করার আগে inspection না করালে কী কী সমস্যা হতে পারে? QC inspection-এর types ও benefits...",
    date: "2024-12-20",
    readTime: "4 min",
    category: "Quality",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="font-mono text-xs tracking-[0.15em] uppercase text-gold mb-3">BLOG & RESOURCES</div>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold text-white mb-2 leading-tight">
            জ্ঞান ও <em className="italic text-gold">গাইড</em>
          </h1>
          <p className="text-lg text-muted">
            China import, sourcing tips, এবং customs guide — বাংলায়
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group bg-navy/50 border border-white/[0.07] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(212,168,67,0.08)]"
            >
              {/* Colored top bar */}
              <div className="h-1 bg-gradient-to-r from-red to-gold" />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-0.5 bg-red/10 text-red text-xs rounded font-mono">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Calendar size={12} />
                    {new Date(post.date).toLocaleDateString("bn-BD")}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted">
                    <Clock size={12} />
                    {post.readTime}
                  </div>
                </div>

                <h2 className="text-lg font-bold text-white group-hover:text-gold transition-colors mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <span className="inline-flex items-center gap-1 text-sm text-gold/70 group-hover:text-gold transition-colors">
                  পড়ুন <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
