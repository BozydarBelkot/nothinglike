import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/interactions/ScrollProgress";
import { CustomCursor } from "@/components/interactions/CustomCursor";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = "https://jastrzab.studio";
const description =
  "JASTRZAB is an independent photographer and visual storyteller. An ongoing exploration of people, places, light and the moments in between.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "JASTRZAB — Independent Photographer",
    template: "%s — JASTRZAB",
  },
  description,
  applicationName: "JASTRZAB",
  authors: [{ name: "JASTRZAB" }],
  creator: "JASTRZAB",
  keywords: [
    "photography",
    "photographer",
    "visual storytelling",
    "sport photography",
    "concert photography",
    "nature photography",
    "architecture photography",
    "editorial",
    "Wrocław",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "JASTRZAB",
    locale: "en_GB",
    url: "/",
    title: "JASTRZAB — Independent Photographer",
    description,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1248,
        height: 832,
        alt: "Feature photograph from the JASTRZAB archive",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JASTRZAB — Independent Photographer",
    description,
    images: ["/images/hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F7F5" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('jastrzab-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = stored === 'light' || stored === 'dark' ? stored : (systemDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
  } catch (error) {
    document.documentElement.dataset.theme = 'light';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        id="top"
        className={`${geistSans.variable} ${geistMono.variable} font-sans`}
      >
        <a href="#main" className="skip-link">
          SKIP TO CONTENT
        </a>
        <ScrollProgress />
        <CustomCursor />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
