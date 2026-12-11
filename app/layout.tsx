import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import { assetPath } from "@/lib/utils";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

const ppEiko = localFont({
  src: "../public/fonts/PPEiko-Medium.woff2",
  weight: "500",
  style: "normal",
  display: "swap",
  variable: "--font-pp-eiko",
});

export const metadata: Metadata = {
  title: "Client Associates — Annual Client Feedback Survey",
  description:
    "At Client Associates, your experience matters the most to us. Share your feedback in this short 1–3 minute annual survey.",
  icons: {
    icon: [
      { url: assetPath("/favicon.ico") },
      {
        url: assetPath("/favicon-16x16.png"),
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: assetPath("/favicon-32x32.png"),
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180" }],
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
      className={`${inter.variable} ${ppEiko.variable} h-full antialiased`}
    >
      <body className="min-h-full font-inter antialiased bg-ca-canvas text-ca-ink">
        {children}
      </body>
    </html>
  );
}
