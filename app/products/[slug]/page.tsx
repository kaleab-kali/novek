import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  generateJsonLd,
  generatePageMetadata,
} from "@/lib/seo";
import { products } from "@/lib/data/products";
import { siteConfig } from "@/lib/data/site";
import { FAQAccordion } from "@/components/shared/faq-accordion";
import { ArrowRight, ChevronRight, CheckCircle2, ExternalLink } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const generateStaticParams = () =>
  products.map((p) => ({ slug: p.slug }));

const EXTRA_PRODUCT_KEYWORDS: Record<string, string[]> = {
  senedhub: [
    "senedhub.et",
    "SenedHub Ethiopia",
    "Ethiopian capital market data",
    "Ethiopian Securities Exchange data",
    "Ethiopian financial disclosures",
    "Vyllion SenedHub",
  ],
  "vyllion-capital-market-ecosystem": [
    "Vyllion",
    "Vyllion IBP",
    "VyllionQuant",
    "Vyllion HFT",
    "Vyllion OS",
    "Vyllion Cyber",
    "Vyllion Crowdfund",
    "VyllionTerminal",
    "Vyllion IMS",
    "Vyllion AI",
    "Vyllion Wallet",
    "Vyllion Valuation",
    "Vyllion Escrow",
    "SenedHub",
    "senedhub.et",
    "investment and portfolio management system Ethiopia",
  ],
};

const PRODUCT_EXTERNAL_URLS: Record<string, string> = {
  senedhub: "https://senedhub.et",
};

const VYLLION_MODULES = [
  { name: "Vyllion IBP", role: "Investment Banking Platform for deal workflows and capital raising" },
  { name: "VyllionQuant", role: "Quantitative research, strategy modeling, and market analytics" },
  { name: "Vyllion HFT", role: "Low-latency, high-frequency trading execution infrastructure" },
  { name: "Vyllion OS", role: "Unified operating environment for capital market teams" },
  { name: "Vyllion Cyber", role: "Cybersecurity monitoring and infrastructure protection" },
  { name: "Vyllion Crowdfund", role: "Crowdfunding and structured investor participation platform" },
  { name: "VyllionTerminal", role: "Market terminal and analytics workspace" },
  { name: "Vyllion IMS", role: "Investment and Portfolio Management System" },
  { name: "Vyllion AI", role: "AI layer for market analysis, workflows, and decision support" },
  { name: "Vyllion Wallet", role: "Digital wallet and settlement account layer" },
  { name: "Vyllion Valuation", role: "Asset and company valuation software" },
  { name: "Vyllion Escrow", role: "Escrow management and transaction protection" },
  { name: "SenedHub", role: "Capital market data and disclosures hub (senedhub.et)" },
] as const;

export const generateMetadata = async ({
  params,
}: PageProps): Promise<Metadata> => {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};
  const metaDescription = `${product.name} by NOVEK ICT Solutions. ${product.tagline} ${product.shortDescription}`.slice(0, 160);
  return generatePageMetadata({
    title: `${product.name} | NOVEK ICT Solutions`,
    description: metaDescription,
    path: `/products/${product.slug}`,
    keywords: [
      product.name,
      `${product.name} Ethiopia`,
      "NOVEK ICT Solutions",
      ...(EXTRA_PRODUCT_KEYWORDS[product.slug] || []),
      ...product.techStack,
    ],
  });
};

const ProductDetailPage = async ({ params }: PageProps) => {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const externalUrl = PRODUCT_EXTERNAL_URLS[product.slug];
  const structuredData = [
    breadcrumbJsonLd([
      { name: "Home", href: "/" },
      { name: "Products", href: "/products" },
      { name: product.name, href: `/products/${product.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: product.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: product.description,
      url: `${siteConfig.url}/products/${product.slug}`,
      mainEntityOfPage: `${siteConfig.url}/products/${product.slug}`,
      ...(externalUrl ? { sameAs: [externalUrl] } : {}),
      provider: {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
      },
      featureList: product.features.map((feature) => feature.title),
    },
    ...(product.faq.length > 0
      ? [
          faqJsonLd(
            product.faq.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          ),
        ]
      : []),
  ];

  return (
    <main className="pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={generateJsonLd(structuredData)}
      />

      {/* Breadcrumb */}
      <div className="container-custom mb-8">
        <nav className="flex items-center gap-2 text-sm text-[--text-tertiary]">
          <Link
            href="/"
            className="transition-colors hover:text-[--text-secondary]"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href="/products"
            className="transition-colors hover:text-[--text-secondary]"
          >
            Products
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[--text-primary]">{product.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="max-w-3xl">
            <h1 className="mb-4 font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl xl:text-5xl">
              {product.name}
            </h1>
            <p className="mb-6 font-heading text-lg text-[--gold]">
              {product.tagline}
            </p>
            <p className="text-base leading-relaxed text-[--text-secondary] md:text-lg">
              {product.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[--text-tertiary]">
              <span>Built by {siteConfig.name} &middot; Addis Ababa, Ethiopia</span>
              {externalUrl && (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[--gold]/40 bg-[--gold]/10 px-3.5 py-2 text-xs font-medium text-[--gold] transition-colors hover:bg-[--gold] hover:text-[#0A0F1E]"
                >
                  Visit {externalUrl.replace("https://", "")}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {product.slug === "vyllion-capital-market-ecosystem" && (
        <section className="section-padding pt-0">
          <div className="container-custom">
            <h2 className="mb-6 font-heading text-2xl font-semibold text-white md:text-3xl">
              Ecosystem Modules
            </h2>
            <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0D1527]">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-white/[0.08] text-xs uppercase tracking-wider text-[--gold]">
                  <tr>
                    <th className="px-5 py-3.5 font-medium">Module</th>
                    <th className="px-5 py-3.5 font-medium">Primary Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-[--text-secondary]">
                  {VYLLION_MODULES.map((mod) => (
                    <tr key={mod.name}>
                      <td className="whitespace-nowrap px-5 py-3 font-medium text-white">
                        {mod.name === "SenedHub" ? (
                          <Link
                            href="/products/senedhub"
                            className="text-[--gold] hover:underline"
                          >
                            {mod.name}
                          </Link>
                        ) : (
                          mod.name
                        )}
                      </td>
                      <td className="px-5 py-3">{mod.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="section-padding bg-[--navy-900]">
        <div className="container-custom">
          <h2 className="mb-12 font-heading text-2xl font-semibold text-white md:text-3xl">
            Key Features
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature.title} className="card-surface rounded-xl p-6">
                <h3 className="mb-2 font-heading text-base font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-[--text-secondary]">
                  {feature.description}
                </p>
                {feature.subFeatures && feature.subFeatures.length > 0 && (
                  <ul className="space-y-1.5">
                    {feature.subFeatures.map((sub) => (
                      <li
                        key={sub}
                        className="flex items-center gap-2 text-sm text-[--text-secondary]"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[--gold]" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      {product.howItWorks.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="mb-12 font-heading text-2xl font-semibold text-white md:text-3xl">
              How It Works
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {product.howItWorks.map((step) => (
                <div key={step.number}>
                  <span className="mb-3 block font-heading text-3xl font-bold text-[--gold] opacity-30">
                    {String(step.number).padStart(2, "0")}
                  </span>
                  <h3 className="mb-2 font-heading text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[--text-secondary]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Use Cases */}
      {product.useCases.length > 0 && (
        <section className="section-padding bg-[--navy-900]">
          <div className="container-custom">
            <h2 className="mb-12 font-heading text-2xl font-semibold text-white md:text-3xl">
              Who It&apos;s For
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {product.useCases.map((uc) => (
                <div key={uc.title} className="card-surface rounded-xl p-6">
                  <h3 className="mb-2 font-heading text-base font-semibold text-white">
                    {uc.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[--text-secondary]">
                    {uc.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Integrations */}
      {product.integrations.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="mb-12 font-heading text-2xl font-semibold text-white md:text-3xl">
              Integrations
            </h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {product.integrations.map((integration) => (
                <div
                  key={integration.name}
                  className="card-surface rounded-xl p-6"
                >
                  <h3 className="mb-2 font-heading text-base font-semibold text-white">
                    {integration.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[--text-secondary]">
                    {integration.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {product.faq.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <h2 className="mb-12 font-heading text-2xl font-semibold text-white md:text-3xl">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl">
              <FAQAccordion items={product.faq} />
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding bg-[--navy-900]">
        <div className="container-custom text-center">
          <h2 className="mb-4 font-heading text-2xl font-semibold text-white md:text-3xl">
            Interested in {product.name}?
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-[--text-secondary]">
            Schedule a demo or talk to our team about how {product.name} can work
            for your business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-[--gold] px-6 py-3 text-sm font-medium text-[--navy-950] transition-opacity hover:opacity-90"
          >
            Request a Demo
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default ProductDetailPage;
