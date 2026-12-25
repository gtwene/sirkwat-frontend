import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/api";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const description =
  "Sirkwat Digitals is a creative digital agency delivering web design, web development, branding, SEO and digital marketing that helps brands grow online.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sirkwat Digitals — Web Design, Branding & Digital Marketing Agency",
    template: "%s | Sirkwat Digitals",
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "digital agency",
    "web design",
    "web development",
    "branding",
    "SEO services",
    "digital marketing",
    "social media marketing",
    "content marketing",
    "Sirkwat Digitals",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: "Sirkwat Digitals — Solutions for brands that inspire",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Sirkwat Digitals — Solutions for brands that inspire",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  icons: { icon: "/logo-light.png", apple: "/logo-light.png" },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/logo-light.png`,
      description,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/logo-light.png`,
      priceRange: "$$",
      description,
      areaServed: "Worldwide",
      parent: { "@id": `${SITE_URL}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital services",
        itemListElement: ["Web Design & Development", "Brand Identity", "SEO", "Social Media Marketing", "Content Marketing"].map(
          (n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })
        ),
      },
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-background focus:p-3">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
