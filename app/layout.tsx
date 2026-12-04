import type { Metadata, Viewport } from "next";
import {
  DM_Serif_Display,
  Inter,
  JetBrains_Mono,
  Manrope,
} from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const productionSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://siddhichitroda.github.io";

const metadataBaseUrl = new URL(productionSiteUrl);

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#171A18" },
    { media: "(prefers-color-scheme: dark)", color: "#171A18" },
  ],
};

export const metadata: Metadata = {
  metadataBase: metadataBaseUrl,
  title: portfolioData.seo.title,
  description: portfolioData.seo.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Siddhi Chitroda",
    "Information Technology Graduate",
    "Web Developer",
    "Next.js Portfolio",
    "AI Applications",
    "Mumbai",
  ],
  authors: [{ name: portfolioData.person.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: productionSiteUrl,
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
    siteName: portfolioData.person.name,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: portfolioData.seo.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.seo.title,
    description: portfolioData.seo.description,
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${inter.variable} ${dmSerif.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
