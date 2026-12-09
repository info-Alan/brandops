import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell, { WhatsAppIcon } from "@/components/BrandOpsShell";
import { buildWhatsAppUrl, CRUDOPS_URL, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "About BrandOps — Brand Strategy Company in Kochi, Kerala",
  description:
    "Learn about BrandOps, the branding and creative agency in Kochi, Kerala built by CrudOps. We craft brand strategy, visual identity systems, and campaigns for growing businesses.",
  path: "/about",
});

const PRINCIPLES = [
  {
    num: "01",
    title: "Systems Over Decoration",
    desc: "A standalone logo cannot carry a modern business. We design modular visual and verbal systems that hold together across websites, packaging, print, and social feeds.",
  },
  {
    num: "02",
    title: "Clarity Before Volume",
    desc: "Before a single layout is crafted, we sharpen brand positioning, audience insight, and messaging structure so every creative choice drives business recall.",
  },
  {
    num: "03",
    title: "Engineered for Digital",
    desc: "Born inside CrudOps in Kochi, BrandOps pairs creative direction with digital rigor—delivering brand guidelines, UI-ready typography, and campaign toolkits.",
  },
  {
    num: "04",
    title: "Built to Outlast Trends",
    desc: "We strip away visual clutter in favor of stark contrast, disciplined hierarchy, and timeless brand architecture that compounds equity year after year.",
  },
];

const STUDIO_FOCUS = [
  { value: "Identity", label: "Visual & Logo Systems" },
  { value: "Content", label: "Social & Editorial Engines" },
  { value: "Campaigns", label: "Advertising & Meta Ads" },
  { value: "Kochi", label: "Serving All of Kerala" },
];

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: `${SITE_URL}/about`,
  name: "About BrandOps — Brand Strategy Company in Kochi, Kerala",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
]);

export default function AboutPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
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
            <span>About BrandOps · Kochi, Kerala</span>
          </div>
          <h1 className={styles.pageTitle}>
            BRAND STRATEGY <span className={styles.pageTitleRed}>COMPANY</span> IN KOCHI.
          </h1>
          <p className={styles.pageLead}>
            BrandOps is a brand strategy, creative, and advertising practice in
            Kochi, Kerala—part of{" "}
            <a
              href={CRUDOPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#facc15] hover:underline underline-offset-4"
            >
              CrudOps
            </a>
            —helping ambitious businesses build complete brand systems.
          </p>
        </div>
      </section>

      {/* Origin Story (Light editorial) */}
      <section className={styles.sectionLight}>
        <div className={styles.sectionInner}>
          <div className={styles.splitGrid}>
            <div className={styles.revealEl}>
              <div className={styles.manifestoLabel}>
                <div className={styles.labelLine} />
                <span>Who We Are</span>
              </div>
              <h2 className={styles.editorialHeadingLight}>
                Where brand strategy meets systems thinking.
              </h2>
            </div>

            <div className={styles.revealEl}>
              <p className={styles.bodyCopyLight}>
                Most branding studios hand over a static logo file and walk
                away. Yet real businesses compete inside live feeds, websites,
                outdoor hoardings, and paid Meta Ads campaigns—places where a
                brand needs living architecture, not fragile decoration.
              </p>
              <p className={styles.bodyCopyLight}>
                Operating from <strong>Kochi, Kerala</strong> as the dedicated
                branding division of{" "}
                <a
                  href={CRUDOPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-4 hover:text-[#e50914] transition-colors"
                >
                  CrudOps
                </a>
                , BrandOps unites
                brand strategists, graphic designers, content creators, and
                performance marketers. We partner with startups, retail and
                hospitality brands, real estate companies, and established
                organizations across Kerala as well as global clients—mainly in
                the US and the Middle East.
              </p>
              <p className={styles.bodyCopyLight}>
                Whether launching a new venture or leading a full corporate
                rebrand, we build cohesive identities that connect every detail—
                from the first impression to measurable customer enquiries.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principles (Dark) */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className={`${styles.philosophyHeader} ${styles.revealEl}`}>
            <span className={styles.sectionIndex}>—</span>
            <h2 className={styles.editorialHeadingDark}>How We Think</h2>
          </div>

          <div className={styles.darkCardGrid}>
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.num}
                className={`${styles.darkCard} ${styles.revealEl}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className={styles.darkCardNum}>{item.num}</div>
                <h3 className={styles.darkCardTitle}>{item.title}</h3>
                <p className={styles.darkCardDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Focus (Off-White) */}
      <section className={styles.sectionOffWhite}>
        <div className={styles.sectionInner}>
          <div className={styles.statsRow}>
            {STUDIO_FOCUS.map((m) => (
              <div key={m.label} className={`${styles.statItem} ${styles.revealEl}`}>
                <div className={styles.statValue}>{m.value}</div>
                <div className={styles.statLabel}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.notify}>
        <div className={styles.notifyInner}>
          <div className={styles.revealEl}>
            <p className={styles.notifyOverline}>Work with us</p>
            <h2 className={styles.notifyTitle}>Let&apos;s shape your brand.</h2>
            <p className={styles.notifyText}>
              Planning a new brand launch, rebranding, or advertising campaign
              in Kerala? Message our Kochi team on WhatsApp or explore our
              services.
            </p>
            <div className={styles.pageHeroActions}>
              <a
                href={buildWhatsAppUrl(
                  "Hi BrandOps! I'd like to learn more about your branding services."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp
              </a>
              <Link href="/services" className={styles.secondaryBtn}>
                Explore Services →
              </Link>
            </div>
          </div>

          <div className={`${styles.notifyOrb} ${styles.revealEl}`} />
        </div>
      </section>
    </BrandOpsShell>
  );
}
