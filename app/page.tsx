import { generatePageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/data/site";
import { Hero } from "@/components/sections/hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { GlobalOutsourcingPreview } from "@/components/sections/global-outsourcing-preview";
import { ProductsShowcase } from "@/components/sections/products-showcase";
import { AboutSnapshot } from "@/components/sections/about-snapshot";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Testimonials } from "@/components/sections/testimonials";
import { ImpactMetrics } from "@/components/sections/impact-metrics";
import { FAQPreview } from "@/components/sections/faq-preview";
import { ScheduleConsultation } from "@/components/sections/schedule-consultation";
import { CTABanner } from "@/components/sections/cta-banner";

export const metadata = generatePageMetadata({
  title: "NOVEK ICT Solutions | Software, AI & Capital Market Systems in Ethiopia",
  description:
    "NOVEK ICT Solutions builds custom software, AI platforms, the Vyllion Capital Market Ecosystem, SenedHub (senedhub.et), e-invoicing SaaS, ERP, CRM, and digital products in Addis Ababa, Ethiopia.",
  path: "",
  keywords: [
    "software company Addis Ababa",
    "software development Ethiopia",
    "custom software Ethiopia",
    "best outsourcing company in ethiopia",
    "software outsourcing company ethiopia",
    "hire developers in ethiopia",
    "ERP systems Ethiopia",
    "e-invoicing software Ethiopia",
    "AI integration Ethiopia",
    "Vyllion Capital Market Ecosystem",
    "SenedHub",
    "senedhub.et",
    "Ethiopian capital market data",
    "Vyllion IBP",
    "VyllionQuant",
    "Vyllion HFT",
    "Vyllion IMS",
    "Tarik",
    "Spark",
    "Mama's Circle",
    "Gojo",
    "Volent",
    "One More Day OMD",
    "Kenu",
    "Kirkir",
    "NOVEK ICT Solutions",
    "NOVEK",
    "novek",
    "novak",
    "noval",
    "novel ethiopia",
    "novak ethiopia",
    "noval ethiopia",
    "nowek",
    "nowak",
    "novak software",
    "novel software ethiopia",
    "noval software",
    "novek tech",
    "novak tech",
    "novel tech",
    "noval tech",
    "novak ict solutions",
    "novel ict solutions",
    "novek addis ababa",
    "novak addis ababa",
    "novel addis ababa",
    "best tech company Ethiopia",
  ],
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <GlobalOutsourcingPreview />
      <ProductsShowcase />
      <ImpactMetrics />
      <AboutSnapshot />
      <WhyChooseUs />
      <Testimonials />
      <FAQPreview />
      <ScheduleConsultation id="schedule" />
      <CTABanner />
    </>
  );
}
