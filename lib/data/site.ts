import type { SiteConfig } from "@/lib/types";

export const siteConfig: SiteConfig = {
  name: "NOVEK ICT Solutions",
  description:
    "NOVEK ICT Solutions is an Ethiopian software engineering and AI company based in Addis Ababa. We build the Vyllion Capital Market Ecosystem, SenedHub (senedhub.et), e-invoicing SaaS, ERP, CRM, hospitality platforms, AI products, event and legal-tech tools, and custom business systems.",
  url: "https://www.novek.et",
  ogImage: "/og/default-og.png",
  email: "info@novek.et",
  phone: "+251987888646",
  address: "4th Floor, Lem Hotel Building, Megnagna, Addis Ababa, Ethiopia",
  social: {
    linkedin: "https://linkedin.com/company/novektech",
    twitter: "https://twitter.com/novektech",
    github: "https://github.com/novektech",
    facebook: "https://facebook.com/novektech",
    instagram: "https://instagram.com/novektech",
  },
  googleVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  yandexVerification: "194f462845dea97b",
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/kaleab-g-zeleke/30min",
  brandAliases: [
    "NOVEK",
    "NOVEK Solutions",
    "NOVEK Ethiopia",
    "NOVEK Tech",
    "Novak",
    "Noval",
    "Novel",
    "Nowek",
    "Nowak",
    "Novak Ethiopia",
    "Novel Ethiopia",
    "Noval Ethiopia",
    "Novak Tech",
    "Novel Tech",
    "Noval Tech",
    "Novak ICT Solutions",
    "Novel ICT Solutions",
    "Noval ICT Solutions",
    "Novak Software",
    "Novel Software",
    "novek.et",
  ],
};

export const socialExtended = {
  ...siteConfig.social,
  tiktok: "https://www.tiktok.com/@novek_tech",
  youtube: "https://www.youtube.com/@novek-tech",
};

export const companyStats = [
  { value: "68+", label: "Projects completed" },
  { value: "20+", label: "Team members" },
  { value: "12+", label: "Countries served" },
  { value: "24/7", label: "Support" },
] as const;

export const impactMetrics = companyStats;
