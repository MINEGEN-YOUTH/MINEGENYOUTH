import type { Metadata, Viewport } from "next";
import { Fraunces, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PwaManager } from "@/components/pwa/PwaManager";
import { PwaLaunchSplash } from "@/components/pwa/PwaLaunchSplash";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0b1f4d",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://minegenyouth.example.com"),
  applicationName: "MINEGEN YOUTH",
  title: {
    default: "MINEGEN YOUTH — Discover · Develop · Extract",
    template: "%s · MINEGEN YOUTH",
  },
  description:
    "Mine Generation Youth is a youth mining enterprise from the University of Dar es Salaam, School of Mines and Geosciences, participating in the Mining for a Brighter Tomorrow (MBT) program. Operating in Geita Region, Tanzania.",
  appleWebApp: {
    capable: true,
    title: "MINEGEN YOUTH",
    statusBarStyle: "default",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Mine Generation Youth",
    "MBT Tanzania",
    "Mining for a Brighter Tomorrow",
    "University of Dar es Salaam",
    "School of Mines and Geosciences",
    "small-scale mining Tanzania",
    "mineral processing",
    "value addition",
    "Geita Region",
    "youth mining Tanzania",
    "responsible mining",
  ],
  authors: [{ name: "Mine Generation Youth" }],
  openGraph: {
    type: "website",
    title: "MINEGEN YOUTH — Discover · Develop · Extract",
    description:
      "A youth mining enterprise from the University of Dar es Salaam, School of Mines and Geosciences, operating in Geita Region, Tanzania.",
    siteName: "MINEGEN YOUTH",
  },
  twitter: {
    card: "summary_large_image",
    title: "MINEGEN YOUTH",
    description:
      "A youth mining enterprise from the University of Dar es Salaam, operating in Geita Region, Tanzania.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink-900 text-fg-light">
        <PwaLaunchSplash />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <PwaManager />
      </body>
    </html>
  );
}
