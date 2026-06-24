import type { Metadata } from "next";
import "./globals.css";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "FanDNA: Your World Cup Memory Agent",
  description:
    "Every prediction. Every hot take. Every opinion. FanDNA stores your World Cup 2026 reactions on Walrus and uses them against you in the best possible way.",
  keywords: ["World Cup 2026", "AI agent", "Walrus Memory", "football predictions", "fan profile"],
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "FanDNA: Your World Cup Memory Agent",
    description: "The AI that remembers every prediction you have ever made and roasts you for it.",
    type: "website",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
