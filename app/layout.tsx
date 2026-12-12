import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({
  src: [
    { path: "./fonts/instrument-serif-regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});
const script = localFont({
  src: "./fonts/pinyon-script-regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-script",
  display: "swap",
});
const sans = localFont({
  src: "./fonts/inter-tight-variable.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-sans",
  display: "swap",
});
const hand = localFont({
  src: "./fonts/gloock-regular.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-hand",
  display: "swap",
});
const bullet = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-bullet",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: "Somya Upadhyay — A Developer's Field Notes",
  description: "Somya Upadhyay is a B.Tech CSE student at BIT Mesra building software and applied AI/ML: GraphSentinel, PharmaDrishti, two accepted research papers, and hackathon wins.",
  applicationName: "Somya — Origin Story",
  authors: [{ name: "Somya Upadhyay" }],
  openGraph: {
    title: "Somya Upadhyay — A Developer's Field Notes",
    description: "I didn't start with a master plan. I started by building.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Somya Upadhyay — A Developer's Field Notes",
    description: "I didn't start with a master plan. I started by building.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFCF8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${script.variable} ${sans.variable} ${hand.variable} ${bullet.variable}`}>
      <body>{children}</body>
    </html>
  );
}
