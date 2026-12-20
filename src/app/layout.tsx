import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Purushottam Kumar — Full-Stack & Frontend Engineer",
  description:
    "Portfolio of Purushottam Kumar (React, Next.js, TypeScript, Django). Selected case studies in AI contract intelligence, multi-tenant storefronts, and production web systems.",
  openGraph: {
    title: "Purushottam Kumar — Full-Stack & Frontend Engineer",
    description:
      "Frontend-focused full-stack engineer shipping React, Next.js, TypeScript, and Django products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#0B0B0C] text-[#F4F3EF] selection:bg-[#E5A96D]/25 selection:text-[#F4F3EF]"
      >
        {children}
      </body>
    </html>
  );
}
