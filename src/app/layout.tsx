import type { Metadata } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FYN Clothes — For Your Needs",
  description:
    "FYN Clothes — Premium sablon streetwear. Bold designs, quality prints, built for those who dare to stand out.",
  keywords: ["FYN Clothes", "streetwear", "sablon", "clothing", "fashion"],
  openGraph: {
    title: "FYN Clothes — For Your Needs",
    description: "Premium sablon streetwear. Bold designs, quality prints.",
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
      lang="id"
      className={`${bebasNeue.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        {children}
      </body>
    </html>
  );
}
