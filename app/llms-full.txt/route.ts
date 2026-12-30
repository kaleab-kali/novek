import { answerEngineQuestions, industrySolutions } from "@/lib/data/answer-engine";
import { blogPosts } from "@/lib/data/blog";
import { faqItems } from "@/lib/data/faq";
import { products } from "@/lib/data/products";
import { projects } from "@/lib/data/projects";
import { services } from "@/lib/data/services";
import { companyStats, siteConfig } from "@/lib/data/site";

export const dynamic = "force-static";

export function GET() {
  const statsSection = companyStats
    .map((stat) => `- ${stat.label}: ${stat.value}`)
    .join("\n");

  const servicesSection = services
    .map(
      (s) => `### ${s.name}
URL: ${siteConfig.url}/services/${s.slug}
Summary: ${s.shortDescription}
Description: ${s.description}
Technologies: ${s.technologies.join(", ")}`,
    )
    .join("\n\n");

  const productsSection = products
    .map((p) => {
      const featureNames = p.features.map((f) => f.title).join(", ");
      const external = p.slug === "senedhub" ? "\nDomain: https://senedhub.et" : "";
      return `### ${p.name}
URL: ${siteConfig.url}/products/${p.slug}${external}
Tagline: ${p.tagline}
Summary: ${p.shortDescription}
Description: ${p.description}
Key Features: ${featureNames}
Tech Stack: ${p.techStack.join(", ")}`;
    })
    .join("\n\n");

  const projectsSection = projects
    .map((proj) => {
      const metrics = proj.results.map((r) => `${r.value} ${r.label}`).join("; ");
      return `### ${proj.name} (${proj.industry}, ${proj.year})
URL: ${siteConfig.url}/projects/${proj.slug}
Summary: ${proj.shortDescription}
Results: ${metrics}
Tech Stack: ${proj.techStack.join(", ")}`;
    })
    .join("\n\n");

  const industriesSection = industrySolutions
    .map(
      (ind) => `### ${ind.title}
Question: ${ind.question}
Answer: ${ind.answer}
Capabilities: ${ind.capabilities.join(", ")}`,
    )
    .join("\n\n");

  const qaSection = [...answerEngineQuestions, ...faqItems]
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join("\n\n");

  const blogSection = blogPosts
    .map(
      (post) =>
        `- ${post.title} (${post.date}): ${siteConfig.url}/blog/${post.slug} — ${post.excerpt}`,
    )
    .join("\n");

  const body = `# NOVEK ICT Solutions — Full Knowledge Base

Official Name: ${siteConfig.name}
Website: ${siteConfig.url}
Summary File: ${siteConfig.url}/llms.txt
Capital Market Data Platform: SenedHub (https://senedhub.et)
Email: ${siteConfig.email}
Phone: ${siteConfig.phone}
Headquarters: ${siteConfig.address}
Description: ${siteConfig.description}

## Company Facts
${statsSection}

## Social Profiles
${Object.entries(siteConfig.social)
  .map(([key, url]) => `- ${key}: ${url}`)
  .join("\n")}

## Services (${services.length})

${servicesSection}

## Products (${products.length})

${productsSection}

## Delivered Projects (${projects.length})

${projectsSection}

## Industry Solutions

${industriesSection}

## Frequently Asked Questions & Direct Answers

${qaSection}

## Blog Articles

${blogSection}
`;

  return new Response(body, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
