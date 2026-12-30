import type { Metadata } from "next";
import { siteConfig } from "@/lib/data/site";

interface GenerateMetadataProps {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  authors?: string[];
  keywords?: string[];
}

export function generatePageMetadata({
  title,
  description,
  path = "",
  image,
  type = "website",
  publishedTime,
  authors,
  keywords,
}: GenerateMetadataProps): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image || siteConfig.ogImage;
  const fullTitle = title.includes("NOVEK")
    ? title
    : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url,
    },
    ...(keywords && keywords.length > 0 && { keywords }),
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
      type,
      ...(publishedTime && { publishedTime }),
      ...(authors && { authors }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    applicationName: siteConfig.name,
    appleWebApp: {
      title: "NOVEK",
      statusBarStyle: "default",
      capable: true,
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
  };
}

export function generateJsonLd(data: unknown) {
  return {
    __html: JSON.stringify(data),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: "NOVEK ICT Solutions",
    alternateName: siteConfig.brandAliases || [
      "NOVEK",
      "Novak",
      "Noval",
      "Novel",
      "novek.et",
    ],
    url: `${siteConfig.url}/`,
    logo: `${siteConfig.url}/icons/android-chrome-512x512.png`,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      contactType: "customer service",
    },
    sameAs: Object.values(siteConfig.social),
  };
}

export function websiteJsonLd() {
  return {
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
  };
}

export function breadcrumbJsonLd(
  items: { name: string; href: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd(service: {
  name: string;
  description: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    url: `${siteConfig.url}/services/${service.slug}`,
  };
}

export function professionalServiceJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    alternateName: "NOVEK",
    url: siteConfig.url,
    image: `${siteConfig.url}/og/default-og.png`,
    logo: `${siteConfig.url}/logo1.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "4th Floor, Lem Hotel Building, Megnagna",
      addressLocality: "Addis Ababa",
      addressCountry: "ET",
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
      "call center services in Ethiopia",
      "customer support outsourcing",
      "offshore software development",
      "dedicated development teams",
      "IT staff augmentation",
      "hire software developers in Ethiopia",
      "custom software development",
      "AI engineering",
      "machine learning engineering",
      "AI integration",
      "e-invoicing software in Ethiopia",
      "ERP software",
      "CRM software",
      "Vyllion Capital Market Ecosystem",
      "SenedHub (senedhub.et)",
      "Ethiopian capital market data",
      "investment banking software",
      "quantitative trading software",
      "high-frequency trading systems",
      "investment and portfolio management systems",
      "crowdfunding platforms",
      "escrow and digital wallet software",
      "company valuation software",
      "capital market cybersecurity",
      "broker back office systems",
      "order management systems",
      "middle office management systems",
      "front office management systems",
      "shareholder management systems",
      "hospitality management software",
      "tax intelligence software",
      "restaurant management systems",
      "property management systems",
      "event and conference management platforms",
      "legal case tracking software",
      "community and maternal support apps",
      "voice-enabled presentation and debate platforms",
      "digital family archive apps",
      "digital transformation",
      "Next.js web development",
    ],
    sameAs: Object.values(siteConfig.social),
  };
}

export function jobPostingJsonLd(job: {
  title: string;
  description: string;
  location: string;
  type: string;
  postedDate: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: job.postedDate,
    employmentType: job.type === "full-time" ? "FULL_TIME" : job.type.toUpperCase(),
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "ET",
      },
    },
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
  };
}
