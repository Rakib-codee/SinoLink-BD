"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, ChevronDown } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", labelBn: "হোম" },
  { href: "/services", label: "Services", labelBn: "সেবাসমূহ" },
  { href: "/products", label: "Products", labelBn: "পণ্যসমূহ" },
  { href: "/how-it-works", label: "How It Works", labelBn: "কীভাবে কাজ করি" },
  { href: "/pricing", label: "Pricing", labelBn: "মূল্য তালিকা" },
  { href: "/about", label: "About", labelBn: "আমাদের সম্পর্কে" },
  { href: "/blog", label: "Blog", labelBn: "ব্লগ" },
  { href: "/contact", label: "Contact", labelBn: "যোগাযোগ" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lang, setLang] = useState<"bn" | "en">("bn");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur-md border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-red flex items-center justify-center text-white font-bold text-xl">
              S
            </div>
            <div>
              <span className="text-white font-bold text-xl tracking-tight">
                Sino<span className="text-gold">Link</span> BD
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm text-muted hover:text-white transition-colors duration-200 rounded-lg hover:bg-white/5"
              >
                {lang === "bn" ? link.labelBn : link.label}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="px-3 py-1.5 text-xs font-mono border border-white/10 rounded-md text-muted hover:text-gold hover:border-gold/30 transition-all"
            >
              {lang === "bn" ? "EN" : "বাংলা"}
            </button>

            {/* Track Order */}
            <Link
              href="/tracking"
              className="px-4 py-2 text-sm border border-white/10 rounded-md text-white hover:border-gold/30 hover:text-gold transition-all"
            >
              Track Order
            </Link>

            {/* CTA */}
            <Link
              href="/get-quote"
              className="px-5 py-2 text-sm bg-red hover:bg-red-dim text-white rounded-md transition-all font-medium"
            >
              {lang === "bn" ? "ফ্রি Quote নিন" : "Get Free Quote"}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-white/5 mt-2">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                {lang === "bn" ? link.labelBn : link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <button
                onClick={() => setLang(lang === "bn" ? "en" : "bn")}
                className="w-full px-4 py-2 text-sm border border-white/10 rounded-md text-muted hover:text-gold transition-all"
              >
                {lang === "bn" ? "Switch to English" : "বাংলায় দেখুন"}
              </button>
              <Link
                href="/get-quote"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-4 py-3 bg-red hover:bg-red-dim text-white rounded-md transition-all font-medium"
              >
                {lang === "bn" ? "ফ্রি Quote নিন" : "Get Free Quote"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
