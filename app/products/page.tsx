import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { products } from "@/lib/data/products";
import {
  Calculator,
  UtensilsCrossed,
  Layers,
  Building2,
  Sparkles,
  Users,
  Hotel,
  ShoppingCart,
  ShoppingBag,
  FileText,
  Heart,
  Phone,
  MessageCircle,
  LineChart,
  Briefcase,
  ClipboardList,
  Shield,
  Monitor,
  Network,
  Gamepad2,
  CalendarDays,
  LifeBuoy,
  Scale,
  Mic,
  ArrowRight,
} from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Software Products | Vyllion, SenedHub, ERP, E-Invoicing & Apps",
  description:
    "Explore 25 software products built by NOVEK ICT Solutions in Addis Ababa: Vyllion Capital Market Ecosystem, SenedHub (senedhub.et), NOVEK E-Invoicing, ERP, CRM, Tarik, Spark, Mama's Circle, Gojo, Volent, OMD, Kenu, and Kirkir.",
  path: "/products",
  keywords: [
    "software products Ethiopia",
    "Vyllion Capital Market Ecosystem",
    "SenedHub",
    "senedhub.et",
    "Vyllion IBP",
    "VyllionQuant",
    "Vyllion HFT",
    "Vyllion IMS",
    "e-invoicing SaaS Ethiopia",
    "ERP software Addis Ababa",
    "CRM software Ethiopia",
    "tax intelligence Ethiopia",
    "capital market software Ethiopia",
    "hospitality management Ethiopia",
    "Tarik app",
    "Spark AI dating companion",
    "Mama's Circle",
    "Gojo couples app",
    "Volent event management",
    "One More Day OMD",
    "Kenu court case tracker",
    "Kirkir presentation debate app",
  ],
});

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Calculator,
  UtensilsCrossed,
  Layers,
  Building2,
  Sparkles,
  Users,
  Hotel,
  ShoppingCart,
  ShoppingBag,
  FileText,
  Heart,
  Phone,
  MessageCircle,
  LineChart,
  Briefcase,
  ClipboardList,
  Shield,
  Monitor,
  Network,
  Gamepad2,
  CalendarDays,
  LifeBuoy,
  Scale,
  Mic,
};

const ProductsPage = () => {
  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="overline mb-4 block">Our Products</span>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl xl:text-5xl">
              Software Products for Ethiopian Businesses
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[--text-secondary] md:text-lg">
              E-invoicing, ERP, CRM, capital market systems, hospitality
              software, property tools, and customer-facing apps designed,
              developed, and supported by our team in Addis Ababa.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {products.map((product) => {
              const Icon = ICON_MAP[product.icon];
              return (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="card-surface-hover group flex flex-col rounded-xl p-6 md:p-8"
                >
                  <div className="mb-4 flex items-center gap-3">
                    {Icon && (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[--gold-dim]">
                        <Icon className="h-5 w-5 text-[--gold]" />
                      </div>
                    )}
                    <h2 className="font-heading text-lg font-semibold text-white">
                      {product.name}
                    </h2>
                  </div>
                  <p className="mb-2 text-sm font-medium text-[--gold]">
                    {product.tagline}
                  </p>
                  <p className="mb-6 flex-1 text-sm leading-relaxed text-[--text-secondary]">
                    {product.shortDescription}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-[--light-blue] transition-colors group-hover:text-[--light-blue-muted]">
                    View product
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProductsPage;
