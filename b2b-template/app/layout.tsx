import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import ChatWidgetSlot from "@/app/components/ChatWidgetSlot";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "[TODO: Company Name] — Enterprise Platform", /* TODO: copy */
  description: "The enterprise platform that helps revenue teams close more deals, faster.", /* TODO: copy */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "[TODO: Company Name]",
    "url": "[TODO: https://yoursite.com]",
    "logo": "[TODO: logo URL]",
    "sameAs": ["[TODO: LinkedIn]", "[TODO: Twitter]"],
  };

  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Navbar />
        <div className="page">
          {children}
        </div>
        <Footer />
        <ChatWidgetSlot />
      </body>
    </html>
  );
}
