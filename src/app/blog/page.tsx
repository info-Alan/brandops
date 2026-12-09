import type { Metadata } from "next";
import Link from "next/link";
import BlogListClient from "@/components/BlogListClient";
import BrandOpsShell, { WhatsAppIcon } from "@/components/BrandOpsShell";
import { BLOG_POSTS } from "@/lib/blog";
import { buildWhatsAppUrl, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Journal — Branding, Strategy & Meta Ads Insights | BrandOps",
  description:
    "Read insights from BrandOps in Kochi on brand strategy, visual identity systems, branding vs logo design, social media content, and Meta Ads growth in Kerala.",
  path: "/blog",
});

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  url: `${SITE_URL}/blog`,
  name: "BrandOps Journal — Branding, Strategy & Meta Ads Insights",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
]);

export default function BlogPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section className={styles.pageHero}>
        <div className={styles.pageHeroInner}>
          <div className={styles.pageOverline}>
            <span className={styles.labelLine} />
            <span>Journal &amp; Insights</span>
          </div>
          <h1 className={styles.pageTitle}>
            IDEAS <span className={styles.pageTitleRed}>BEYOND</span> THE LOGO.
          </h1>
          <p className={styles.pageLead}>
            Notes on brand strategy, visual identity systems, creative
            campaigns, and Meta Ads growth from Kochi, Kerala.
          </p>
        </div>
      </section>

      <BlogListClient posts={BLOG_POSTS} />

      {/* CTA */}
      <section className={styles.notify}>
        <div className={styles.notifyInner}>
          <div className={styles.revealEl}>
            <p className={styles.notifyOverline}>Work with BrandOps</p>
            <h2 className={styles.notifyTitle}>Want to apply this?</h2>
            <p className={styles.notifyText}>
              Let&apos;s talk about your brand architecture, content engine, or
              Meta Ads strategy directly on WhatsApp.
            </p>
            <div className={styles.pageHeroActions}>
              <a
                href={buildWhatsAppUrl(
                  "Hi BrandOps! I read your journal and would like to discuss a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp
              </a>
              <Link href="/contact" className={styles.secondaryBtn}>
                Send Brief →
              </Link>
            </div>
          </div>

          <div className={`${styles.notifyOrb} ${styles.revealEl}`} />
        </div>
      </section>
    </BrandOpsShell>
  );
}
