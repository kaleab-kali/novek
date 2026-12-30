import { products } from "@/lib/data/products";
import { services } from "@/lib/data/services";
import { companyStats, siteConfig } from "@/lib/data/site";

export const dynamic = "force-static";

export function GET() {
  const statsLine = companyStats.map((s) => `${s.value} ${s.label}`).join(" | ");
  const productLines = products
    .map(
      (product) =>
        `- [${product.name}](${siteConfig.url}/products/${product.slug}): ${product.shortDescription}`,
    )
    .join("\n");

  const serviceLines = services
    .map(
      (service) =>
        `- [${service.name}](${siteConfig.url}/services/${service.slug}): ${service.shortDescription}`,
    )
    .join("\n");

  const body = `# NOVEK ICT Solutions

> Ethiopian software engineering, AI, and fintech company headquartered in Addis Ababa.

- Website: ${siteConfig.url}
- Full AI Knowledge Base: ${siteConfig.url}/llms-full.txt
- Contact: ${siteConfig.email}
- Phone: ${siteConfig.phone}
- Address: ${siteConfig.address}
- Company Facts: ${statsLine}
- Key Capital Market Platform: SenedHub (https://senedhub.et)

## Overview

NOVEK ICT Solutions builds enterprise software, capital market infrastructure, AI integrations, ERP and CRM systems, e-invoicing SaaS, hospitality and restaurant systems, event and legal-tech platforms, and consumer/community apps for Ethiopia and global clients.

## Flagship Ecosystems & Platforms

- **Vyllion Capital Market Ecosystem**: Suite of 12+ platforms covering Vyllion IBP (Investment Banking Platform), VyllionQuant, Vyllion HFT, Vyllion OS, Vyllion Cyber, Vyllion Crowdfund, VyllionTerminal, Vyllion IMS (Investment & Portfolio Management System), Vyllion AI, Vyllion Wallet, Vyllion Valuation, Vyllion Escrow, and SenedHub (https://senedhub.et).
- **SenedHub (https://senedhub.et)**: Ethiopian capital market data, company profiles, securities information, financial disclosures, news, and market education platform.

## All Products (${products.length})

${productLines}

## Services (${services.length})

${serviceLines}

## Key Pages

- [Software Outsourcing](${siteConfig.url}/outsourcing): Dedicated engineering teams and staff augmentation from Addis Ababa (UTC+3).
- [Projects](${siteConfig.url}/projects): Production systems delivered across tax compliance, hospitality, manufacturing, retail, food & beverage, and real estate.
- [Industries](${siteConfig.url}/industries): Sector-specific software solutions.
- [Why NOVEK](${siteConfig.url}/why-novek): Capabilities, engineering approach, and common client questions.
- [FAQ](${siteConfig.url}/faq): Frequently asked questions on services, products, billing, security, and support.
- [Blog](${siteConfig.url}/blog): Guides on ERP in Ethiopia, e-invoicing, and software outsourcing.
- [Contact](${siteConfig.url}/contact): Start a project or request a consultation.

## Brand Names & Common Spellings

- Official name: NOVEK ICT Solutions
- Common references: NOVEK, NOVEK Ethiopia, Novek Tech, novek.et
- Common search misspellings: Novak, Noval, Novel, Nowek, Nowak
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
