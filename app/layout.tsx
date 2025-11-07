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
  title: "AwardFlight1 - Find the Best Award Flight Deals",
  description: "Search and compare award flights across multiple loyalty programs. Find the best deals using your points and miles from Chase, Amex, Capital One, and more.",
  keywords: "award flights, points, miles, loyalty programs, flight deals, travel rewards",
  authors: [{ name: "AwardFlight1" }],
  openGraph: {
    title: "AwardFlight1 - Find the Best Award Flight Deals",
    description: "Search and compare award flights across multiple loyalty programs.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AwardFlight1 - Find the Best Award Flight Deals",
    description: "Search and compare award flights across multiple loyalty programs.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
