import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ProductName — Ship faster. Scale smarter.", /* TODO: copy */
  description: "The platform that helps teams move faster and grow with confidence.", /* TODO: copy */
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={syne.variable}>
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
