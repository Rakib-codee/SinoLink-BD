import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  services: [
    { href: "/services#b2b", label: "B2B Bulk Sourcing" },
    { href: "/services#b2c", label: "B2C Personal Shopping" },
    { href: "/services#qc", label: "Quality Inspection" },
    { href: "/services#freight", label: "Freight & Customs" },
    { href: "/services#research", label: "Product Research" },
    { href: "/services#consolidation", label: "Consolidation" },
  ],
  quickLinks: [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/pricing", label: "Pricing" },
    { href: "/tracking", label: "Track Order" },
    { href: "/get-quote", label: "Get Free Quote" },
    { href: "/blog", label: "Blog & Resources" },
    { href: "/contact", label: "Contact Us" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red flex items-center justify-center text-white font-bold text-xl">
                S
              </div>
              <span className="text-white font-bold text-xl">
                Sino<span className="text-gold">Link</span> BD
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed mb-4">
              China থেকে আপনার দোরগোড়ায়। আমরা China-to-Bangladesh product
              sourcing-এ আপনার বিশ্বস্ত পার্টনার।
            </p>
            <div className="flex gap-3">
              {["facebook", "instagram", "linkedin", "youtube"].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com/sinolinkbd`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-muted hover:text-gold hover:bg-white/10 transition-all text-xs font-mono uppercase"
                >
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-mono uppercase tracking-wider">
              Services
            </h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-mono uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 font-mono uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-4">
              <div>
                <p className="text-gold text-xs font-mono mb-1">🇧🇩 BANGLADESH OFFICE</p>
                <div className="flex items-start gap-2 text-sm text-muted">
                  <MapPin size={14} className="mt-1 shrink-0" />
                  <span>Dhaka, Bangladesh</span>
                </div>
              </div>
              <div>
                <p className="text-gold text-xs font-mono mb-1">🇨🇳 CHINA OFFICE</p>
                <div className="flex items-start gap-2 text-sm text-muted">
                  <MapPin size={14} className="mt-1 shrink-0" />
                  <span>Guangzhou, China</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Phone size={14} className="shrink-0" />
                <span>+880 1XXX-XXXXXX</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Mail size={14} className="shrink-0" />
                <span>info@sinolinkbd.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted text-xs">
            © {new Date().getFullYear()} SinoLink BD. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
