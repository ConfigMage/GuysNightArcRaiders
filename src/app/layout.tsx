import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arc Raiders Loot Guide | Items, Materials & Recycling Database",
  description: "Complete Arc Raiders loot guide with 200+ items. Know what to keep, sell, or recycle. Material uses, crafting recipes, workshop upgrades, and ARC enemy drops.",
  keywords: "Arc Raiders, loot guide, items database, recycling, crafting, materials, workshop, ARC enemies",
  openGraph: {
    title: "Arc Raiders Loot Guide",
    description: "Complete loot database for Arc Raiders - Items, Materials, Recycling & more",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="pt-16 min-h-screen bg-gradient-radial bg-grid">
          {children}
        </main>
      </body>
    </html>
  );
}
