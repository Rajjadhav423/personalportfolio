import type { Metadata } from "next";
import { Instrument_Serif, IBM_Plex_Sans, IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import { themeScript } from "@/components/ThemeToggle";
import { siteUrl } from "@/lib/site";

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-grotesk" });

const { personal } = portfolioData;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${personal.name} · Software Engineer`, template: `%s · ${personal.name}` },
  description: personal.description,
  authors: [{ name: personal.name }],
  openGraph: { title: `${personal.name} · Software Engineer`, description: personal.description, type: "website" },
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrument.variable} ${plexSans.variable} ${plexMono.variable} ${grotesk.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
