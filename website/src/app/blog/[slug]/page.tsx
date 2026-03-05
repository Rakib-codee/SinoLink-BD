import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, ArrowRight } from "lucide-react";

// In production, this would come from a database/CMS
const blogContent: Record<string, {
  title: string;
  titleEn: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}> = {
  "alibaba-vs-1688": {
    title: "Alibaba vs 1688 — কোনটা ভালো?",
    titleEn: "Alibaba vs 1688 — Which is Better?",
    date: "2025-02-15",
    readTime: "5 min",
    category: "Guide",
    content: `
## Alibaba কী?

Alibaba (alibaba.com) হলো China-র সবচেয়ে বড় international B2B marketplace। এটা মূলত foreign buyers-দের জন্য designed — English interface, USD pricing, এবং Trade Assurance protection আছে।

### Alibaba-র সুবিধা:
- English interface — ভাষার সমস্যা নেই
- Trade Assurance — payment protection
- Verified supplier badges
- International shipping support
- MOQ সাধারণত reasonable

### Alibaba-র অসুবিধা:
- Price সাধারণত বেশি (international markup)
- কিছু supplier verified হলেও quality guarantee নেই
- Response time ধীর হতে পারে

---

## 1688 কী?

1688 (1688.com) হলো Alibaba Group-এরই domestic Chinese marketplace। এটা মূলত China-র domestic buyers-দের জন্য — Chinese language, RMB pricing।

### 1688-র সুবিধা:
- Price অনেক কম (domestic pricing)
- Alibaba-র চেয়ে 20-40% সাশ্রয়ী
- বেশি product variety
- Factory-direct pricing

### 1688-র অসুবিধা:
- সব Chinese ভাষায় — language barrier
- No international shipping support
- Payment: Alipay only (Chinese bank account লাগে)
- কোনো buyer protection নেই foreigners-এর জন্য

---

## তাহলে কোনটা বাছবেন?

| Feature | Alibaba | 1688 |
|---------|---------|------|
| Price | Higher | Lower (20-40%) |
| Language | English | Chinese only |
| Payment | PayPal, T/T, LC | Alipay only |
| Protection | Trade Assurance | None (for foreigners) |
| Shipping | International | Domestic only |

**আমাদের পরামর্শ:** যদি আপনি নিজে কিনতে চান, Alibaba ব্যবহার করুন। কিন্তু যদি SinoLink BD-র মতো sourcing agent ব্যবহার করেন, তাহলে 1688 থেকে অনেক সাশ্রয়ী দামে পণ্য পাবেন — কারণ আমরা 1688 + Taobao-তে সরাসরি কিনতে পারি!
    `,
  },
  "china-import-requirements": {
    title: "China থেকে import করতে কী কী লাগে?",
    titleEn: "Requirements for Importing from China to Bangladesh",
    date: "2025-02-10",
    readTime: "8 min",
    category: "Import Guide",
    content: `
## Bangladesh-এ China থেকে Import করতে কী কী লাগে?

China থেকে Bangladesh-এ পণ্য import করা আগের চেয়ে অনেক সহজ হয়ে গেছে। তবে কিছু basic requirements জানা থাকলে আপনি hassle-free import করতে পারবেন।

### ব্যবসায়িক Import-এর জন্য (B2B):

1. **Trade License** — City Corporation / Pourashava থেকে
2. **TIN Certificate** — National Board of Revenue থেকে
3. **IRC (Import Registration Certificate)** — Chief Controller of Import & Export থেকে
4. **Bank Account** — AD (Authorized Dealer) branch-এ
5. **Membership** — Chamber of Commerce (recommended)

### Documents প্রতি Shipment-এ:

- Commercial Invoice
- Packing List
- Bill of Lading (BL) / Air Waybill (AWB)
- Certificate of Origin (CO)
- Insurance Certificate
- LC / TT payment proof

### ব্যক্তিগত Import-এর জন্য (B2C):

ছোট personal order-এ (value 10,000 BDT-এর নিচে) সাধারণত formal documentation লাগে না। তবে customs-এ declaration দিতে হতে পারে।

### Customs Duty:

- Product category অনুযায়ী duty rate ভিন্ন হয়
- Electronics: 10-30% (product-ভেদে)
- Clothing: 25-45%
- Total tax = Customs Duty + Supplementary Duty + VAT + AIT

### SinoLink BD কীভাবে সাহায্য করে:

আমরা সব documentation, customs clearance, এবং delivery handle করি। আপনাকে শুধু পণ্যের চাহিদা জানাতে হবে — বাকিটা আমাদের!
    `,
  },
};

// Default content for slugs not explicitly defined
const defaultContent = {
  title: "Blog Post",
  titleEn: "Blog Post",
  date: "2025-01-01",
  readTime: "5 min",
  category: "General",
  content: "এই আর্টিকেলটি শীঘ্রই আসছে। Stay tuned!",
};

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = blogContent[slug] || defaultContent;
  return {
    title: `${post.title} | SinoLink BD Blog`,
    description: post.content.substring(0, 150),
  };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = blogContent[slug] || defaultContent;

  return (
    <div className="min-h-screen pt-28 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors mb-8"
        >
          <ArrowLeft size={14} /> ব্লগে ফিরে যান
        </Link>

        {/* Post Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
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

          <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-2">
            {post.title}
          </h1>
          <p className="text-sm text-muted font-mono">{post.titleEn}</p>
        </div>

        {/* Post Content */}
        <article className="prose prose-invert prose-sm max-w-none">
          <div
            className="text-muted leading-relaxed space-y-4 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:mt-8 [&_h2]:mb-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-3 [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_hr]:border-white/10 [&_hr]:my-8 [&_table]:w-full [&_table]:text-sm [&_th]:text-left [&_th]:text-gold [&_th]:py-2 [&_th]:px-3 [&_th]:border-b [&_th]:border-white/10 [&_td]:py-2 [&_td]:px-3 [&_td]:border-b [&_td]:border-white/5"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/^## (.*$)/gm, '<h2>$1</h2>')
                .replace(/^### (.*$)/gm, '<h3>$1</h3>')
                .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                .replace(/^- (.*$)/gm, '<li>$1</li>')
                .replace(/(<li>.*<\/li>\n?)+/gm, (match) => `<ul>${match}</ul>`)
                .replace(/^---$/gm, '<hr />')
                .replace(/\n\n/g, '</p><p>')
                .replace(/^\|.*\|$/gm, '') // Simple table handling
            }}
          />
        </article>

        {/* CTA */}
        <div className="mt-12 bg-navy/50 border border-white/5 rounded-2xl p-8 text-center">
          <h3 className="text-lg font-bold text-white mb-2">
            China থেকে পণ্য আনতে চান?
          </h3>
          <p className="text-sm text-muted mb-4">
            আমরা আপনাকে সাহায্য করতে পারি!
          </p>
          <Link
            href="/get-quote"
            className="inline-flex items-center gap-2 px-6 py-3 bg-red hover:bg-red-dim text-white rounded-md text-sm transition-all"
          >
            ফ্রি Quote নিন <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
