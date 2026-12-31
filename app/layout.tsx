import "./globals.css";
import type { Metadata } from "next";
import {
  Inter,
  Bricolage_Grotesque,
  Public_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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
        className={`${publicSans.className} bg-[#F8FAFC] text-[#0B1426] min-h-screen flex flex-col antialiased overflow-x-hidden selection:bg-emerald-500/20 selection:text-[#0B1426]`}
      >
        <ScrollProgressBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
