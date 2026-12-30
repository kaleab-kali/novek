import Link from "next/link";
import { generatePageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/data/site";
import { ArrowRight, Mail } from "lucide-react";

export const metadata = generatePageMetadata({
  title: "Careers | NOVEK ICT Solutions",
  description:
    "Careers at NOVEK ICT Solutions in Addis Ababa, Ethiopia. Our careers page will open soon with new roles.",
  path: "/careers",
  keywords: [
    "NOVEK careers",
    "tech jobs Addis Ababa",
    "software jobs Ethiopia",
  ],
});

const CareersPage = () => {
  return (
    <main className="pt-24">
      <section className="section-padding">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl text-center">
            <span className="overline mb-4 block">Careers</span>
            <h1 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl xl:text-5xl">
              Opening Soon
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[--text-secondary] md:text-lg">
              We are currently updating our careers page and do not have open
              roles listed right now. Please check back soon.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-xl rounded-xl border border-white/[0.06] bg-[#0D1527] p-8 text-center">
            <Mail className="mx-auto mb-4 h-6 w-6 text-[--gold]" />
            <h2 className="mb-2 font-heading text-lg font-semibold text-white">
              Want to introduce yourself?
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-[--text-secondary]">
              If you are an engineer, designer, or product specialist in
              Ethiopia and would like to connect for future openings, send us a
              short note and your CV.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${siteConfig.email}?subject=Careers%20Inquiry`}
                className="inline-flex items-center gap-2 rounded-lg bg-[--gold] px-5 py-2.5 text-sm font-medium text-[#0A0F1E] transition-opacity hover:opacity-90"
              >
                Email {siteConfig.email}
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/[0.04]"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default CareersPage;
