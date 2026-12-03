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
  metadataBase: new URL("https://mapmygenes.co.in"),
  title: {
    default: "mapmygenes.co.in · binge your biology",
    template: "%s · mapmygenes.co.in",
  },
  description:
    "A browsable, streaming-style library of genetics - short, answer-first reads about food, fitness, sleep, family health and the basics, written for South Asian biology. Free for everyone.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
