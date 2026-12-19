import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://abhinavdixit.com"),
  title: "Abhinav Dixit — Frontend Systems Engineer",
  description:
    "Senior Frontend Engineer shaping high-performance, accessible web systems. React, Next.js, TypeScript, architecture, and product impact.",
  openGraph: {
    title: "Abhinav Dixit — Frontend Systems Engineer",
    description:
      "Interactive portfolio and engineering proof from Yatra, CRED, and StampMyVisa.",
    type: "website",
    url: "https://abhinavdixit.com",
    siteName: "Abhinav Dixit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhinav Dixit — Frontend Systems Engineer",
    description:
      "Performance, architecture, and product impact from Yatra, CRED, and StampMyVisa.",
    creator: "@highonranking",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
