import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";

/** Editorial serif for headlines (gives "storyteller" warmth) */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

/** Clean grotesk for body & UI (gives "technically sharp" precision) */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://muthamafrancs.github.io/portfolio/";

const metadataBase = new URL(siteUrl.endsWith("/") ? siteUrl : `${siteUrl}/`);
const ogProfileImage = new URL(
  "assets/images/profileyaalast.jpeg",
  metadataBase,
).href;

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Francis Muthama — Software Developer & Systems Thinker",
    template: "%s · Francis Muthama",
  },
  description:
    "Portfolio of Francis Muthama — Software Developer with a deep love for systems thinking. Full-stack development, Python data pipelines, and hackathon-winning products.",
  authors: [{ name: "Francis Muthama Musau" }],
  openGraph: {
    title: "Francis Muthama — Software Developer & Systems Thinker",
    description:
      "Grounded, technically sharp portfolio showcasing full-stack systems, data engineering, and shipped projects.",
    url: siteUrl,
    siteName: "Francis Muthama",
    locale: "en_KE",
    type: "website",
    images: [
      {
        url: ogProfileImage,
        alt: "Francis Muthama — profile photo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Francis Muthama — Software Developer & Systems Thinker",
    description:
      "Software Developer & Systems Thinker · Full-stack platforms, Python data automation, hackathon wins, and community growth.",
    images: [ogProfileImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1917" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${inter.variable}`}>
      <body
        className="min-h-screen bg-surface font-sans text-ink antialiased selection:bg-accent/20 selection:text-accent dark:bg-stone-900 dark:text-stone-100"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
