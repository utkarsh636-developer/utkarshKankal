import type { Metadata } from "next";
import { Rye, Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const rye = Rye({
  variable: "--font-rye",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Utkarsh Kankal — Full-Stack Developer",
  description:
    "Full-Stack Developer & Backend Enthusiast. Building things. Solving problems. Writing my own story.",
  openGraph: {
    title: "Utkarsh Kankal — Full-Stack Developer",
    description: "Building things. Solving problems. Writing my own story.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Kankal — Full-Stack Developer",
    description: "Building things. Solving problems. Writing my own story.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${rye.variable} ${cormorantGaramond.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full bg-[#17100D] text-[#F0E2C5] antialiased overflow-x-hidden font-body">
        {children}
      </body>
    </html>
  );
}
