import type { Metadata } from "next";
import { Barlow_Condensed, IBM_Plex_Sans_Thai, Plus_Jakarta_Sans } from "next/font/google";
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

const plexThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-thai",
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
      className={`${barlow.variable} ${jakarta.variable} ${plexThai.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-canvas text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
