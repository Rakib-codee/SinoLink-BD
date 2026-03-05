"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";

const messages: Record<string, string> = {
  "/": "আসসালামু আলাইকুম! আমি SinoLink BD থেকে একটা quote নিতে চাই।",
  "/get-quote": "Quote সম্পর্কে কথা বলতে চাই।",
  "/products": "এই product টা source করতে চাই।",
  "/tracking": "আমার order সম্পর্কে জানতে চাই।",
};

const PHONE = "8801XXXXXXXXX";

export default function WhatsAppFloat() {
  const pathname = usePathname();
  const message = messages[pathname] || messages["/"];
  const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[30px] right-[30px] z-[1000] w-15 h-15 rounded-full bg-whatsapp flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-all duration-300 cursor-pointer hover:scale-110 hover:shadow-[0_6px_30px_rgba(37,211,102,0.6)]"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} color="white" fill="white" />
    </a>
  );
}
