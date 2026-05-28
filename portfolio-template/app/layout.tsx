import type { Metadata } from "next";
import { Syne } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tati",
  description: "Designer & creative director",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={syne.variable}>
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  );
}
