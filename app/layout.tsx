import "./globals.css";
import type { Metadata } from "next";
import {
  Inter,
  Bricolage_Grotesque,
  Public_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import AppShell from "@/components/AppShell";
import ScrollProgressBar from "@/components/ScrollProgressBar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-public-sans",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono",
  weight: ["400", "500", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://velvetquant.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "VelvetQuant | Binary & Forex Trading Tools, Calculators & Bots",
    template: "%s | VelvetQuant",
  },
  description:
    "Free quantitative trading tools for forex, binary options, and prop firm traders. Calculate prop firm consistency rules, manage risk, and explore algorithmic trading bots.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "VelvetQuant",
    url: siteUrl,
    title: "VelvetQuant | Binary & Forex Trading Tools, Calculators & Bots",
    description:
      "Quantitative trading calculators, prop firm consistency tools, and custom algorithmic trading systems.",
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
      className={`${inter.variable} ${bricolageGrotesque.variable} ${publicSans.variable} ${ibmPlexMono.variable}`}
    >
      <body
        className={`${publicSans.className} bg-[#050505] text-white min-h-screen antialiased overflow-x-hidden selection:bg-[#FFD400] selection:text-[#050505]`}
      >
        <ScrollProgressBar />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
