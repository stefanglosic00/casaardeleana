import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Casa Ardeleană | Gust Tradițional în Sector 3",
  description: "Restaurant cu specific românesc în București. Meniul zilei, evenimente și livrare.",
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body className={`${playfair.variable} ${inter.variable} font-sans bg-ro-cream text-ro-wood antialiased`}>
        {children}
      </body>
    </html>
  );
}