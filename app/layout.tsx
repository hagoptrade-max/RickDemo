import type { Metadata } from "next";
import { Anton, DM_Serif_Display, Barlow } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/announcement-bar";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const display = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const serif = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const body = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LONE STAR WHEEL & TIRE CO. — Heavy-Duty Wheels, Tires & Accessories · Made in USA",
  description:
    "Family-owned since 1987. Commercial-grade wheels, HD tires, jacks, lift kits, and accessories for hard-working trucks. Made in America, shipped free across the U.S.",
  metadataBase: new URL("https://lonestar.example.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} ${serif.variable}`}
    >
      <body className="min-h-screen bg-bone-100 text-coal-900 antialiased font-sans">
        <AnnouncementBar />
        <Navigation />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
