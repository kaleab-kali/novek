import { DM_Sans, JetBrains_Mono } from "next/font/google";
import type { Metadata } from "next";

import "./globals.css";
import { cn } from "@/lib/utils";
import { siteConfig, socialExtended } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { products } from "@/lib/data/products";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { NoiseOverlay } from "@/components/layout/noise-overlay";
import { SkipToContent } from "@/components/layout/skip-to-content";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} - Ethiopian Software & AI Solutions`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  keywords: [
    "best software company in Addis Ababa",
    "software company Addis Ababa",
    "ERP system implementation Ethiopia",
    "mobile app developers Addis Ababa",
    "Flutter mobile app development Ethiopia",
    "Android and iOS app development Ethiopia",
    "website development company Ethiopia",
    "website design and branding Ethiopia",
    "AI automation Addis Ababa",
    "Telebirr Chapa CBE Birr integration",
    "import export software Ethiopia",
    "fintech software development Ethiopia",
    "software development ethiopia",
    "best outsourcing company in ethiopia",
    "software outsourcing company in ethiopia",
    "BPO company in ethiopia",
    "business process outsourcing ethiopia",
    "call center outsourcing ethiopia",
    "customer support outsourcing ethiopia",
    "AI engineering ethiopia",
    "machine learning engineering ethiopia",
    "hire developers in ethiopia",
    "offshore software development addis ababa",
    "dedicated development teams ethiopia",
    "IT staff augmentation ethiopia",
    "tech company addis ababa",
    "custom software ethiopia",
    "ERP software ethiopia",
    "e-invoicing software ethiopia",
    "e-invoicing SaaS ethiopia",
    "capital market software ethiopia",
    "ethiopian capital market data",
    "ethiopian securities exchange software",
    "senedhub",
    "senedhub.et",
    "SenedHub Ethiopia",
    "vyllion",
    "vyllion capital market ecosystem",
    "vyllion ibp",
    "vyllionquant",
    "vyllion hft",
    "vyllion os",
    "vyllion cyber",
    "vyllion crowdfund",
    "vyllionterminal",
    "vyllion ims",
    "vyllion ai",
    "vyllion wallet",
    "vyllion valuation",
    "vyllion escrow",
    "investment portfolio management system ethiopia",
    "broker back office software ethiopia",
    "order management system ethiopia",
    "shareholder management system ethiopia",
    "tarik app ethiopia",
    "spark ai dating companion",
    "mama's circle ethiopia",
    "gojo couples app",
    "volent event management platform",
    "one more day omd app",
    "kenu court case tracker ethiopia",
    "kirkir debate presentation app",
    "event management platform ethiopia",
    "legal case tracking software ethiopia",
    "AI solutions africa",
    "NOVEK ICT Solutions",
    "NOVEK Ethiopia",
    "NOVEK",
    "novek",
    "novak",
    "noval",
    "novel ethiopia",
    "novak ethiopia",
    "noval ethiopia",
    "nowek",
    "nowak",
    "novek tech",
    "novak tech",
    "novel tech",
    "noval tech",
    "novek ict",
    "novak ict",
    "novel ict",
    "noval ict",
    "novak ict solutions",
    "novel ict solutions",
    "noval ict solutions",
    "novek software",
    "novak software",
    "novel software ethiopia",
    "novek technologies",
    "novak technologies",
    "novek addis ababa",
    "novak addis ababa",
    "novel addis ababa",
    "novek et",
    "best tech company Ethiopia",
    "AI company Ethiopia",
    "digital transformation ethiopia",
    "business software products ethiopia",
    "hospitality software ethiopia",
    "tax software ethiopia",
    "web development addis ababa",
    "mobile app development ethiopia",
    "enterprise software ethiopia",
    "IT company ethiopia",
  ],
  authors: [{ name: "NOVEK ICT Solutions" }],
  creator: "NOVEK ICT Solutions",
  publisher: "NOVEK ICT Solutions",
  formatDetection: { telephone: true, email: true },
  category: "technology",
  alternates: { canonical: siteConfig.url },
  icons: {
    icon: [
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { rel: "mask-icon", url: "/icons/favicon-32x32.png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: `${siteConfig.name} - Ethiopian Software & AI Solutions`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/og/default-og.png", width: 1200, height: 630, alt: siteConfig.name }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - Ethiopian Software & AI Solutions`,
    description: siteConfig.description,
    images: ["/og/default-og.png"],
    site: "@novektech",
    creator: "@novektech",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  applicationName: siteConfig.name,
  appleWebApp: {
    title: "NOVEK",
    statusBarStyle: "default",
    capable: true,
  },
  verification: {
    google: siteConfig.googleVerification || undefined,
    yandex: siteConfig.yandexVerification || "194f462845dea97b",
  },
  other: {
    "application-name": siteConfig.name,
    "apple-mobile-web-app-title": "NOVEK",
    "msapplication-TileImage": "/icons/mstile-150x150.png",
    "msapplication-TileColor": "#0A0F1E",
    "theme-color": "#0A0F1E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const allSocials = [
    ...Object.values(siteConfig.social),
    socialExtended.tiktok,
    socialExtended.youtube,
    "https://senedhub.et",
  ];

  const navigationItems = [
    { name: "Services", url: `${siteConfig.url}/services` },
    { name: "Products", url: `${siteConfig.url}/products` },
    { name: "Outsourcing", url: `${siteConfig.url}/outsourcing` },
    { name: "Projects", url: `${siteConfig.url}/projects` },
    { name: "Why NOVEK", url: `${siteConfig.url}/why-novek` },
    { name: "Industries", url: `${siteConfig.url}/industries` },
    { name: "About", url: `${siteConfig.url}/about` },
    { name: "Contact", url: `${siteConfig.url}/contact` },
    { name: "FAQ", url: `${siteConfig.url}/faq` },
    { name: "Blog", url: `${siteConfig.url}/blog` },
    { name: "Careers", url: `${siteConfig.url}/careers` },
  ];

  return (
    <html
      lang="en"
      className={cn("dark antialiased", dmSans.variable, jetbrainsMono.variable)}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <meta name="yandex-verification" content="194f462845dea97b" />
        <meta name="application-name" content="NOVEK ICT Solutions" />
        <meta name="apple-mobile-web-app-title" content="NOVEK" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="NOVEK AI Summary (llms.txt)" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="NOVEK Full Knowledge Base (llms-full.txt)" />
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": `${siteConfig.url}/#organization`,
              name: siteConfig.name,
              legalName: "NOVEK ICT Solutions",
              alternateName: siteConfig.brandAliases || ["NOVEK", "Novak", "Noval", "Novel"],
              url: `${siteConfig.url}/`,
              logo: `${siteConfig.url}/logo1.png`,
              image: `${siteConfig.url}/logo1.png`,
              description: siteConfig.description,
              address: {
                "@type": "PostalAddress",
                streetAddress: "4th Floor, Lem Hotel Building, Megnagna",
                addressLocality: "Addis Ababa",
                postalCode: "1000",
                addressCountry: "ET",
              },
              contactPoint: {
                "@type": "ContactPoint",
                email: siteConfig.email,
                telephone: siteConfig.phone,
                contactType: "customer service",
                availableLanguage: ["English", "Amharic"],
              },
              areaServed: [
                { "@type": "Country", name: "Ethiopia" },
                { "@type": "Country", name: "United States" },
                { "@type": "Country", name: "Germany" },
                { "@type": "Country", name: "United Kingdom" },
                { "@type": "Country", name: "Sweden" },
                { "@type": "Country", name: "Canada" },
                { "@type": "Country", name: "United Arab Emirates" },
                { "@type": "Place", name: "East Africa" },
                { "@type": "Place", name: "Africa" },
                { "@type": "Place", name: "Global" },
              ],
              knowsAbout: [
                "software outsourcing in Ethiopia",
                "BPO in Ethiopia",
                "software-related BPO",
                "call center outsourcing in Ethiopia",
                "customer support and helpdesk outsourcing",
                "AI engineering",
                "machine learning engineering",
                "offshore software development",
                "dedicated development teams",
                "IT staff augmentation",
                "hire software developers in Ethiopia",
                "custom software development in Ethiopia",
                "ERP system implementation in Ethiopia",
                "mobile app development (Flutter, React Native, iOS, Android)",
                "website development and branding in Ethiopia",
                "AI automation solutions in Addis Ababa",
                "local payment integration (Telebirr, Chapa, CBE Birr)",
                "AI integration for businesses",
                "e-invoicing software in Ethiopia",
                "ERP software",
                "CRM software",
                "Vyllion Capital Market Ecosystem",
                "SenedHub (senedhub.et)",
                "Ethiopian capital market data",
                "investment banking software",
                "quantitative trading software",
                "high-frequency trading infrastructure",
                "investment and portfolio management systems",
                "crowdfunding platforms",
                "digital wallet and escrow software",
                "company valuation tools",
                "broker back office systems",
                "order management systems",
                "shareholder management systems",
                "hospitality management software",
                "tax intelligence software",
                "restaurant management software",
                "property management software",
                "event and conference management platforms",
                "legal case tracking platforms",
                "maternal community and postpartum support platforms",
                "youth addiction recovery apps",
                "voice-enabled debate and presentation apps",
                "family legacy archive apps",
                "business software product development",
                "digital transformation",
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "NOVEK Software Products & Services",
                itemListElement: [
                  ...services.map((service) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: service.name,
                      description: service.shortDescription,
                      url: `${siteConfig.url}/services/${service.slug}`,
                    },
                  })),
                  ...products.map((product) => ({
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "SoftwareApplication",
                      name: product.name,
                      description: product.shortDescription,
                      url: `${siteConfig.url}/products/${product.slug}`,
                    },
                  })),
                ],
              },
              sameAs: allSocials,
            }),
          }}
        />
        {/* WebSite Schema: official Google Search Central specification for Site Names */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${siteConfig.url}/#website`,
              name: siteConfig.name,
              alternateName: siteConfig.brandAliases || [
                "NOVEK",
                "Novak",
                "Noval",
                "Novel",
                "novek.et",
              ],
              url: `${siteConfig.url}/`,
              description: siteConfig.description,
              publisher: {
                "@type": "Organization",
                "@id": `${siteConfig.url}/#organization`,
                name: siteConfig.name,
                logo: {
                  "@type": "ImageObject",
                  url: `${siteConfig.url}/logo1.png`,
                },
              },
            }),
          }}
        />
        {/* SiteNavigationElement: standard Schema.org ItemList for sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ItemList",
              itemListElement: navigationItems.map((item, index) => ({
                "@type": "SiteNavigationElement",
                position: index + 1,
                name: item.name,
                url: item.url,
              })),
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#070B16] font-sans text-[#E8E4DC] relative antialiased selection:bg-[#C9A96E]/25 selection:text-[#F5F0E8]">
        {/* Consistent Global Precision Matrix Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage: "radial-gradient(rgba(201, 169, 110, 0.7) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Subtle Ambient Depth Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.14)_0%,rgba(91,141,239,0.04)_50%,transparent_75%)] blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed top-1/2 -right-40 -z-10 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(201,169,110,0.06)_0%,transparent_70%)] blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-10 -left-40 -z-10 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(91,141,239,0.05)_0%,transparent_70%)] blur-[90px]"
        />
        <SkipToContent />
        <ScrollProgress />
        <NoiseOverlay />
        <Navbar />
        <main id="main-content" className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
