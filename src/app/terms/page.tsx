import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell from "@/components/BrandOpsShell";
import { CONTACT_EMAIL, CRUDOPS_URL, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | BrandOps",
  description:
    "Terms and conditions governing the use of brandops.live and creative, branding, and advertising engagements with BrandOps in Kochi, Kerala.",
  path: "/terms",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Terms & Conditions", path: "/terms" },
]);

export default function TermsPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className={styles.pageHero}>
        <div className={styles.pageHeroInner}>
          <div className={styles.pageOverline}>
            <span className={styles.labelLine} />
            <span>Legal · BrandOps</span>
          </div>
          <h1 className={styles.pageTitle}>
            TERMS &amp; <span className={styles.pageTitleRed}>CONDITIONS.</span>
          </h1>
          <p className={styles.pageLead}>
            Guidelines for using {SITE_URL.replace("https://", "")} and
            engaging BrandOps for branding, content, and campaign services.
          </p>
        </div>
      </section>

      <section className={styles.sectionDark}>
        <div className="max-w-[820px] mx-auto space-y-8 text-white/80 text-[15px] leading-[1.85]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/50 mb-2">
              Last updated: December 2026
            </p>
            <p>
              By accessing or using {SITE_URL}, you agree to be bound by these
              Terms &amp; Conditions. BrandOps operates as a branding and
              creative practice under{" "}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#facc15] underline underline-offset-4 hover:text-white"
              >
                CrudOps
              </a>
              , based in Kochi, Kerala, India.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              1. Intellectual Property
            </h2>
            <p>
              All brand marks, case studies, copy, visual assets, moodboards,
              and downloadable portfolio materials displayed on this website are
              the intellectual property of BrandOps /{" "}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#facc15] underline underline-offset-4 hover:text-white"
              >
                CrudOps
              </a>{" "}
              or their
              respective client owners. You may not copy, redistribute, or
              republish our work for commercial use without prior written
              consent.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              2. Project Scopes &amp; Deliverables
            </h2>
            <p>
              Every client engagement—whether brand identity, brand strategy,
              social media branding, or Meta Ads management—is governed by a
              written proposal or statement of work specifying deliverables,
              timelines, revision rounds, and payment milestones.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              3. Acceptable Use
            </h2>
            <p>
              You agree not to misuse this website, attempt unauthorized access
              to our infrastructure, or use automated scraping tools to extract
              proprietary content or creative assets.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              4. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              While we strive to keep all information on this site accurate and
              up to date, the website is provided on an &ldquo;as is&rdquo;
              basis. These terms are governed by the laws of India, with courts
              in Ernakulam, Kerala holding jurisdiction. Questions can be sent
              to{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-white underline underline-offset-4 hover:text-[#e50914]"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-6 font-mono text-[12px] uppercase tracking-[0.12em]">
            <Link
              href="/privacy-policy"
              className="text-white/75 hover:text-white transition-colors"
            >
              Privacy Policy →
            </Link>
            <Link
              href="/cookie-policy"
              className="text-white/75 hover:text-white transition-colors"
            >
              Cookie Policy →
            </Link>
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}

