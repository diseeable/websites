import type { Metadata } from "next";
import { Syne, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// Editorial display font — used for all headings (h1–h4)
const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Craft School — Learn design, brand, and content from working creators", /* TODO: copy */
  description: "Expert-led courses in visual design, brand strategy, content creation, and typography. Join 4,200+ students building skills that matter.", /* TODO: copy */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${syne.variable} ${spaceGrotesk.variable}`}>
      <body>
        <Navbar />
        <div className="page">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
