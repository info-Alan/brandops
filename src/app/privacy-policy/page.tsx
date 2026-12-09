import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell from "@/components/BrandOpsShell";
import { CONTACT_EMAIL, CRUDOPS_URL, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | BrandOps",
  description:
    "Learn how BrandOps (a CrudOps brand in Kochi, Kerala) collects, uses, and protects your personal information when you visit brandops.live or contact our team.",
  path: "/privacy-policy",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy-policy" },
]);

export default function PrivacyPolicyPage() {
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
            PRIVACY <span className={styles.pageTitleRed}>POLICY.</span>
          </h1>
          <p className={styles.pageLead}>
            How BrandOps collects, uses, and safeguards information shared with
            us through {SITE_URL.replace("https://", "")} and direct
            enquiries.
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
              BrandOps (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or
              &ldquo;us&rdquo;), a branding and creative consultancy operating
              under{" "}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#facc15] underline underline-offset-4 hover:text-white"
              >
                CrudOps
              </a>{" "}
              in Kochi, Kerala, India, respects your privacy and
              is committed to protecting the personal details you share with us.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              1. Information We Collect
            </h2>
            <p>
              When you browse our website, download our portfolio, or reach out
              to us via email ({CONTACT_EMAIL}), WhatsApp, or Instagram, we may
              receive:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-white/75">
              <li>
                Contact information you voluntarily provide, such as your name,
                business name, email address, phone number, and project brief.
              </li>
              <li>
                Technical and browser metadata (such as device type, viewport
                size, and cookie consent preferences) required to serve the site
                reliably.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              2. How We Use Your Information
            </h2>
            <p>We use your information strictly to:</p>
            <ul className="list-disc pl-6 space-y-1.5 text-white/75">
              <li>
                Respond to project enquiries, prepare proposals, and deliver
                branding, content, or advertising services.
              </li>
              <li>
                Maintain website security, performance, and your saved cookie
                preferences.
              </li>
              <li>
                Comply with applicable legal, tax, and contractual obligations.
              </li>
            </ul>
            <p>
              We never sell, rent, or trade your personal information to third
              parties.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              3. Cookies &amp; Third-Party Links
            </h2>
            <p>
              We use essential cookies and optional preference cookies as
              explained in our{" "}
              <Link
                href="/cookie-policy"
                className="text-white underline underline-offset-4 hover:text-[#e50914]"
              >
                Cookie Policy
              </Link>
              . Our site also links to external platforms such as WhatsApp,
              Instagram, and{" "}
              <a
                href={CRUDOPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#facc15] underline underline-offset-4 hover:text-white"
              >
                CrudOps
              </a>
              ; their respective privacy policies govern
              data processed on those platforms.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              4. Data Retention &amp; Your Rights
            </h2>
            <p>
              We retain client and enquiry correspondence only for as long as
              needed to fulfill the purpose for which it was collected or as
              required by law. You may request access to, correction of, or
              deletion of your personal data at any time by emailing{" "}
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
              href="/terms"
              className="text-white/75 hover:text-white transition-colors"
            >
              Terms &amp; Conditions →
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

