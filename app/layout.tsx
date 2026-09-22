import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const jbMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Umet Ale — UI/UX Designer, Kathmandu",
  description:
    "Umet Ale, UI/UX designer at Sireto Technology. Five years of product design across SaaS, fintech, and case-management tools, drawn as one working file.",
  openGraph: {
    title: "Umet Ale — UI/UX Designer, Kathmandu",
    description:
      "Five years of product design across SaaS, fintech, and case-management tools, drawn as one working file.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jbMono.variable}`}>
      <body className="bg-shell text-chrome-text font-sans antialiased overflow-hidden">
        {children}
      </body>
    </html>
  );
}
