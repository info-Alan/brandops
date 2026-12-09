import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell from "@/components/BrandOpsShell";
import { CONTACT_EMAIL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Cookie Policy | BrandOps",
  description:
    "Details on how BrandOps uses essential and preference cookies on brandops.live and how you can manage your cookie choices.",
  path: "/cookie-policy",
});

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Cookie Policy", path: "/cookie-policy" },
]);

export default function CookiePolicyPage() {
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
            COOKIE <span className={styles.pageTitleRed}>POLICY.</span>
          </h1>
          <p className={styles.pageLead}>
            How cookies work on brandops.live and how you control them.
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
              Cookies are small text files stored in your browser when you visit
              a website. BrandOps uses a minimal set of cookies to remember your
              consent choices and keep the site performing smoothly.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              1. Cookies We Use
            </h2>
            <div className="overflow-x-auto border border-white/10 rounded-lg">
              <table className="w-full text-left border-collapse text-[14px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03] text-white font-mono text-[11px] uppercase tracking-[0.12em]">
                    <th className="p-3.5">Cookie Name</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Purpose</th>
                    <th className="p-3.5">Duration</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-white/75">
                  <tr>
                    <td className="p-3.5 font-mono text-white">
                      brandops_cookie_consent
                    </td>
                    <td className="p-3.5">Essential</td>
                    <td className="p-3.5">
                      Stores your cookie consent choice (&ldquo;all&rdquo; or
                      &ldquo;essential&rdquo;).
                    </td>
                    <td className="p-3.5">1 year</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-mono text-white">
                      brandops_prefs
                    </td>
                    <td className="p-3.5">Preferences</td>
                    <td className="p-3.5">
                      Remembers optional browsing preferences when you choose
                      Accept All.
                    </td>
                    <td className="p-3.5">1 year</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-white font-semibold text-xl tracking-wide">
              2. Managing Your Cookies
            </h2>
            <p>
              You can select <strong>Essential Only</strong> in our cookie
              notice, or clear/block cookies anytime through your browser
              settings. If you have questions about cookies or data handling,
              contact us at{" "}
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
              href="/terms"
              className="text-white/75 hover:text-white transition-colors"
            >
              Terms &amp; Conditions →
            </Link>
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}

