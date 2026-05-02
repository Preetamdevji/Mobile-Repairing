import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer, Header } from "@/components/layout";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: true,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://example.com"),
  title: {
    template: "%s | QuickFix Tech",
    default: "QuickFix Tech — Same-Day Phone, Laptop & Computer Repair",
  },
  description: "Phones, tablets, laptops, computers, and smartwatches fixed fast. Walk-in welcome — most repairs done same day with a 90-day warranty.",
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "QuickFix Tech",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.svg", type: "image/svg+xml" },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full`}
    >
      <head>
        <meta name="theme-color" content="#3B82F6" />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--color-bg-primary)] text-[var(--color-text-body)] antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
