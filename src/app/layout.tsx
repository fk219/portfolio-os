import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { OSProvider } from "@/lib/os-context";
import { MediaPlayerProvider } from "@/lib/media-player";
import { siteDescription, siteName, siteUrl } from "@/lib/site";
import "./globals.css";
import "@/styles/icons.css";
import "@/styles/os.css";
import "@/styles/apps.css";
import "@/styles/overlays.css";
import "@/styles/ios.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  fallback: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteName,
  description: siteDescription,
  applicationName: "PortfolioOS",
  authors: [{ name: "Furqan Khan", url: "https://github.com/fk219" }],
  creator: "Furqan Khan",
  publisher: "Furqan Khan",
  category: "technology",
  classification: "Portfolio",
  keywords: [
    "Furqan Khan",
    "full-stack developer",
    "portfolio",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "macOS",
    "Dubai developer",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "PortfolioOS",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: siteName,
    description:
      "Explore Furqan Khan's work through an interactive macOS desktop and iPhone: projects, experience, certifications, and contact details.",
    type: "website",
    locale: "en_US",
    url: "/",
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description:
      "An interactive macOS-inspired portfolio for full-stack developer Furqan Khan.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1a2230" },
    { media: "(prefers-color-scheme: dark)", color: "#08090c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <MediaPlayerProvider>
          <OSProvider>{children}</OSProvider>
        </MediaPlayerProvider>
      </body>
    </html>
  );
}
