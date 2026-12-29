import type { Metadata } from "next";
import { Barlow_Condensed, K2D, Plus_Jakarta_Sans } from "next/font/google";
import { LanguageProvider } from "@/lib/language";
import "./globals.css";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const k2d = K2D({
  subsets: ["thai"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-k2d",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tong Tawatchai · Luxury Retail, Retail Training & L&D",
  description:
    "Bilingual portfolio of Tong Tawatchai — luxury retail, retail training, and learning & development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${jakarta.variable} ${k2d.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
