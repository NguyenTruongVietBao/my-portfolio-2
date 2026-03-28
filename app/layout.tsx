import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Display font — Clash Display feel via Google Fonts fallback
const spaceGrotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Clash Display — self-hosted if available, else fallback to system
// We'll simulate with a CSS font-feature-settings trick on Space Grotesk
const clashDisplay = Space_Grotesk({
  variable: "--font-clash",
  subsets: ["latin"],
  display: "swap",
  weight: ["700"],
});

export const metadata: Metadata = {
  title: "Bao Nguyen — Senior Frontend & Fullstack Developer",
  description:
    "Senior Frontend / Fullstack Developer specializing in React, Next.js, and modern web architecture. Building high-performance, accessible web applications based in Ho Chi Minh City, Vietnam.",
  keywords: [
    "Frontend Developer",
    "Fullstack Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: "Nguyen Van Bao" }],
  creator: "Nguyen Van Bao",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nguyenvanbao.dev",
    title: "Bao Nguyen — Senior Frontend & Fullstack Developer",
    description:
      "Senior Frontend / Fullstack Developer specializing in React, Next.js, and modern web architecture.",
    siteName: "Bao Nguyen Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bao Nguyen — Senior Frontend & Fullstack Developer",
    description:
      "Senior Frontend / Fullstack Developer specializing in React, Next.js, and modern web architecture.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geistMono.variable} ${clashDisplay.variable}`}
    >
      <body>
        {children}
      </body>
    </html>
  );
}
