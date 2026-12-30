import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Partners | NOVEK ICT Solutions",
  description:
    "Partnership inquiries and updates from NOVEK ICT Solutions in Addis Ababa, Ethiopia.",
  path: "/partners",
  keywords: [
    "NOVEK partners",
    "technology partnerships Ethiopia",
  ],
});

const PartnersPage = () => {
  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <span className="overline mb-4 block">Partners</span>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl xl:text-5xl">
              Partners
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[--text-secondary] md:text-lg">
              We are updating this page to list only verified, active
              partnerships. Check back soon.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-xl rounded-xl border border-white/[0.06] bg-[#0D1527] p-8 text-center">
            <h2 className="mb-2 font-heading text-lg font-semibold text-white">
              Interested in partnering with NOVEK?
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-[--text-secondary]">
              Reach out to our team if you would like to discuss integration,
              delivery, or commercial partnerships.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[--gold] px-5 py-2.5 text-sm font-medium text-[#0A0F1E] transition-opacity hover:opacity-90"
            >
              Contact us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PartnersPage;
