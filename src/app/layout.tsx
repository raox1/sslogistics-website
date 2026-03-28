import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SS Logistics — Powering Movement. Delivering Trust.",
  description:
    "Full-spectrum logistics solutions across mobility, warehousing, e-commerce fulfillment, and global freight. Technology-driven. Reliability-first.",
  keywords: [
    "logistics",
    "freight",
    "warehousing",
    "supply chain",
    "India logistics",
    "e-commerce fulfillment",
    "FTL PTL",
    "last mile delivery",
  ],
  openGraph: {
    title: "SS Logistics — Powering Movement. Delivering Trust.",
    description:
      "A unified logistics platform integrating transportation, warehousing, fulfillment, and global trade.",
    siteName: "SS Logistics",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
