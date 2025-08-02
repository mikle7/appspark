import { Toaster } from "@/components/ui/sonner";
import { Analytics } from "@vercel/analytics/react";
import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const FigtreeFont = Figtree({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AppSpark - Turn Your App Idea Into a Payment-Ready Business in Just One Day",
  description:
    "Skip the $50K+ development costs. Our proven AI-powered template gets non-technical founders from idea to deployed app accepting payments — fast. Join 2,500+ founders who escaped no-code limitations.",
  keywords: "app development for non-technical founders, build apps with AI, MVP development course, no-code alternative, AI coding course, startup app development",
  openGraph: {
    title: "AppSpark - Turn Your App Idea Into a Payment-Ready Business",
    description: "Skip the $50K+ development costs. AI-powered template for non-technical founders.",
    url: "https://appspark.ai", // Update this to your actual domain
    siteName: "AppSpark",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1280,
        height: 832,
        alt: "AppSpark - AI-powered app development for founders",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AppSpark - Turn Your App Idea Into a Payment-Ready Business",
    description: "Skip the $50K+ development costs. AI-powered template for non-technical founders.",
    images: ["/twitter-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </head>
      <body className={FigtreeFont.className}>
        {children}
        <Toaster richColors position="top-center" />
        <Analytics />
      </body>
    </html>
  );
}
