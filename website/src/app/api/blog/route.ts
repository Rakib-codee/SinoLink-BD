import { NextRequest, NextResponse } from "next/server";

// Static blog data - in production, this could come from a CMS or database
const blogPosts = [
  {
    slug: "alibaba-vs-1688",
    title: "Alibaba vs 1688: কোনটা বাংলাদেশি ক্রেতাদের জন্য ভালো?",
    titleEn: "Alibaba vs 1688: Which is Better for Bangladeshi Buyers?",
    category: "গাইড",
    date: "2025-02-15",
    excerpt:
      "চীন থেকে পণ্য কেনার দুটি প্রধান প্ল্যাটফর্ম — Alibaba এবং 1688। কোনটা আপনার জন্য সঠিক?",
    readTime: "8 min",
  },
  {
    slug: "import-requirements-bangladesh",
    title: "বাংলাদেশে আমদানির জন্য প্রয়োজনীয় কাগজপত্র",
    titleEn: "Required Documents for Import to Bangladesh",
    category: "আমদানি গাইড",
    date: "2025-02-10",
    excerpt:
      "চীন থেকে বাংলাদেশে পণ্য আমদানি করতে কী কী ডকুমেন্ট লাগবে — সম্পূর্ণ গাইড।",
    readTime: "6 min",
  },
  {
    slug: "product-quality-check",
    title: "চীনে প্রোডাক্ট কোয়ালিটি চেক: কেন জরুরি?",
    titleEn: "Product Quality Check in China: Why It Matters",
    category: "কোয়ালিটি",
    date: "2025-02-05",
    excerpt:
      "পণ্য শিপিংয়ের আগে কোয়ালিটি চেক না করালে কী সমস্যা হতে পারে।",
    readTime: "5 min",
  },
  {
    slug: "shipping-air-vs-sea",
    title: "এয়ার vs সি শিপিং: কোনটা বেছে নেবেন?",
    titleEn: "Air vs Sea Shipping: Which to Choose?",
    category: "শিপিং",
    date: "2025-01-28",
    excerpt:
      "পণ্যের ধরন, পরিমাণ ও বাজেট অনুযায়ী সঠিক শিপিং মেথড নির্বাচন।",
    readTime: "7 min",
  },
  {
    slug: "top-products-2025",
    title: "২০২৫ সালে চীন থেকে আমদানির সেরা পণ্য",
    titleEn: "Top Products to Import from China in 2025",
    category: "ট্রেন্ড",
    date: "2025-01-20",
    excerpt:
      "এই বছর কোন পণ্যগুলোর চাহিদা সবচেয়ে বেশি — আমাদের রিসার্চ।",
    readTime: "10 min",
  },
  {
    slug: "payment-methods-china",
    title: "চীনে পেমেন্টের নিরাপদ পদ্ধতি",
    titleEn: "Safe Payment Methods for China Suppliers",
    category: "পেমেন্ট",
    date: "2025-01-15",
    excerpt:
      "চীনা সাপ্লায়ারদের পেমেন্ট করার সময় কীভাবে নিরাপদ থাকবেন।",
    readTime: "6 min",
  },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const slug = searchParams.get("slug");

  if (slug) {
    const post = blogPosts.find((p) => p.slug === slug);
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
  }

  let filtered = blogPosts;
  if (category) {
    filtered = blogPosts.filter((p) => p.category === category);
  }

  return NextResponse.json({ posts: filtered });
}
