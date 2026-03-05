import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "SinoLink BD — China থেকে আপনার দোরগোড়ায়",
  description:
    "Your trusted China-to-Bangladesh product sourcing partner. B2B bulk sourcing, B2C personal shopping, quality inspection, freight & customs clearance.",
  openGraph: {
    title: "SinoLink BD — Your Trusted China Sourcing Partner",
    description:
      "China থেকে বাংলাদেশে পণ্য আনুন সহজে। Electronics, Fashion, এবং আরও অনেক কিছু।",
    url: "https://sinolinkbd.com",
    siteName: "SinoLink BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Mono:wght@400;500&family=Noto+Sans+Bengali:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-black text-white font-sans leading-relaxed overflow-x-hidden selection:bg-red/30 selection:text-white">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
