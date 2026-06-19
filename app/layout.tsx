import type { Metadata } from "next";
import { Fredoka, Nunito, Fraunces } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Shami's Fast Food — Voor de grote trek, eten op de juiste plek!",
  description:
    "Shami's Fast Food: knapperige kipburgers, wraps, buckets, friet, snacks en heerlijke toetjes. Voor de grote trek, eten op de juiste plek!",
  keywords: [
    "Shami's Fast Food",
    "fastfood",
    "kip",
    "burgers",
    "wraps",
    "friet",
    "snacks",
  ],
  openGraph: {
    title: "Shami's Fast Food",
    description: "Voor de grote trek, eten op de juiste plek!",
    type: "website",
    locale: "nl_BE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shami's Fast Food",
    description: "Voor de grote trek, eten op de juiste plek!",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="nl"
      className={`${fredoka.variable} ${nunito.variable} ${fraunces.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
