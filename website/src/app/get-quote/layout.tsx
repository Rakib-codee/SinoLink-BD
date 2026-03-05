import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Get Free Quote | SinoLink BD",
  description:
    "China থেকে পণ্য আনতে ফ্রি quotation নিন। ২৪ ঘণ্টায় response পাবেন।",
};

export default function GetQuoteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
