import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell, { WhatsAppIcon } from "@/components/BrandOpsShell";
import PortfolioGridClient, {
  PortfolioWork,
} from "@/components/PortfolioGridClient";
import { buildWhatsAppUrl, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Portfolio — Brand Identity & Campaign Work | BrandOps Kochi",
  description:
    "Explore brand identity systems, advertising campaigns, and social media branding crafted by BrandOps in Kochi, Kerala for businesses across India.",
  path: "/portfolio",
});

const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: "urban-hoardings",
    title: "Urban Hoardings",
    alt: "Urban Hoardings brand identity, geometric logo, and outdoor billboard advertising creative by BrandOps",
    discipline: "Brand Identity",
    layout: "panoramic",
    image: "/portfolio/urban-hoardings-clean.webp",
    width: 1536,
    height: 683,
  },
  {
    id: "kad-interiors",
    title: "KAD Interior Solutions",
    alt: "KAD Interior Solutions brand identity and interior design campaign visual by BrandOps Kochi",
    discipline: "Brand Identity",
    layout: "panoramic",
    image: "/portfolio/kad-interiors-clean.webp",
    width: 1536,
    height: 639,
  },
  {
    id: "holivo-forest",
    title: "Holivo Holidays — Forest",
    alt: "Holivo Holidays bilingual Malayalam travel advertising campaign designed by BrandOps Kerala",
    discipline: "Campaign Design",
    layout: "panoramic",
    image: "/portfolio/holivo-forest-clean.webp",
    width: 1536,
    height: 639,
  },
  {
    id: "new-delight-winter",
    title: "New Delight Bake House",
    alt: "New Delight Bake House festive Winter is Here 3D campaign creative by BrandOps",
    discipline: "Campaign Design",
    layout: "panoramic",
    image: "/portfolio/new-delight-winter.webp",
    width: 1536,
    height: 677,
  },
  {
    id: "ranthal-woods-moodboard",
    title: "Ranthal Woods — Brand Moodboard",
    alt: "Ranthal Woods hospitality brand moodboard showing logo, nature color palette, typography, textures, and merchandise",
    discipline: "Moodboards",
    layout: "moodboard",
    image: "/portfolio/ranthal-woods-moodboard.webp",
    width: 1536,
    height: 1023,
  },
  {
    id: "kad-moodboard",
    title: "KAD Interior Solutions — Brand Moodboard",
    alt: "KAD Interior Solutions brand moodboard showcasing 3D signage, earthy palette, material textures, and Montserrat typography",
    discipline: "Moodboards",
    layout: "moodboard",
    image: "/portfolio/kad-moodboard.webp",
    width: 1536,
    height: 1023,
  },
  {
    id: "urban-hoardings-moodboard",
    title: "Urban Hoardings — Brand Moodboard",
    alt: "Urban Hoardings brand moodboard detailing green signage, hex color palette, billboard mockup, and typography",
    discipline: "Moodboards",
    layout: "moodboard",
    image: "/portfolio/urban-hoardings-moodboard.webp",
    width: 1536,
    height: 1023,
  },
  {
    id: "brandops-astronaut",
    title: "Beyond Ordinary Growth",
    alt: "BrandOps Beyond Ordinary Growth editorial poster featuring an astronaut planting a BrandOps flag",
    discipline: "Brand Strategy",
    layout: "poster",
    image: "/portfolio/brandops-astronaut.webp",
    width: 932,
    height: 1240,
  },
  {
    id: "brandops-retro-tv",
    title: "Moments Into Memories",
    alt: "BrandOps Malayalam marketing storytelling visual with a child watching a retro television",
    discipline: "Content Systems",
    layout: "poster",
    image: "/portfolio/brandops-retro-tv.webp",
    width: 924,
    height: 1240,
  },
  {
    id: "brandops-vidyarambham",
    title: "Vidyarambham",
    alt: "BrandOps Vidyarambham creative campaign blending Malayalam lettering with a laptop trackpad",
    discipline: "Campaign Design",
    layout: "poster",
    image: "/portfolio/brandops-vidyarambham.webp",
    width: 926,
    height: 1242,
  },
];

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: `${SITE_URL}/portfolio`,
  name: "Portfolio — Brand Identity & Campaign Work | BrandOps Kochi",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Portfolio", path: "/portfolio" },
]);

export default function PortfolioPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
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
            <span>Selected Work · Kochi &amp; Kerala</span>
          </div>
          <h1 className={styles.pageTitle}>
            BRAND IDENTITY &amp; <span className={styles.pageTitleRed}>CAMPAIGN</span> PORTFOLIO.
          </h1>
          <p className={styles.pageLead}>
            A curated collection of brand identities, advertising campaigns, and
            creative systems crafted by BrandOps.
          </p>
        </div>
      </section>

      <PortfolioGridClient works={PORTFOLIO_WORKS} />

      {/* Marquee */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className={styles.marqueeItem}>
              IDENTITY · STRATEGY · CONTENT · CAMPAIGNS
              <span className={styles.marqueeDot}>●</span>
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className={styles.notify}>
        <div className={styles.notifyInner}>
          <div className={styles.revealEl}>
            <p className={styles.notifyOverline}>Next Chapter</p>
            <h2 className={styles.notifyTitle}>Your brand could be next.</h2>
            <p className={styles.notifyText}>
              Looking for brand identity, creative campaigns, or Meta Ads in
              Kochi or across Kerala? Tell us what you&apos;re building.
            </p>
            <div className={styles.pageHeroActions}>
              <a
                href={buildWhatsAppUrl(
                  "Hi BrandOps! I saw your portfolio and want to start a project."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={16} />
                Start on WhatsApp
              </a>
              <Link href="/contact" className={styles.secondaryBtn}>
                Go to Contact →
              </Link>
            </div>
          </div>

          <div className={`${styles.notifyOrb} ${styles.revealEl}`} />
        </div>
      </section>
    </BrandOpsShell>
  );
}
