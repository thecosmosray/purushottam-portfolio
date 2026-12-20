import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { SITE_URL } from "@/lib/site";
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
  metadataBase: new URL(SITE_URL),
  title: "Purushottam Kumar — Full-Stack & Frontend Engineer",
  description:
    "Portfolio of Purushottam Kumar (React, Next.js, TypeScript, Django). Selected case studies in AI contract intelligence, multi-tenant storefronts, and production web systems.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Purushottam Kumar — Full-Stack & Frontend Engineer",
    description:
      "Frontend-focused full-stack engineer shipping React, Next.js, TypeScript, and Django products.",
    url: SITE_URL,
    siteName: "Purushottam Kumar",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Purushottam Kumar",
  url: SITE_URL,
  jobTitle: "Frontend-Focused Full-Stack Developer",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bokaro Steel City",
    addressRegion: "Jharkhand",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/thecosmosray",
    "https://www.linkedin.com/in/purushottam-kumar-52b20132a",
    "https://preetisemwal.in",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
