import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BrandOpsShell, {
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/BrandOpsShell";
import HomeHeroClient from "@/components/HomeHeroClient";
import { INSTAGRAM_URL, SITE_URL, WHATSAPP_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "./brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "BrandOps — Leading Brand Consultancy in Kochi, Kerala",
  description:
    "BrandOps is a leading brand consultancy, creative agency, and digital marketing partner in Kochi, Kerala—building brand systems, visual identities, content, and Meta Ads.",
  path: "/",
});

const CAPABILITIES = [
  {
    num: "001",
    slug: "brand-identity",
    title: "Brand Identity & Visual Systems",
    desc: "Logo design, color systems, typography, graphic design, and digital brand guidelines engineered for startups and established businesses in Kochi and across Kerala.",
    image: "/blog/brand-systems.webp",
  },
  {
    num: "002",
    slug: "brand-strategy",
    title: "Brand Strategy & Positioning",
    desc: "Market positioning, corporate branding, rebranding strategy, and messaging frameworks that give your business a clear competitive edge.",
    image: "/blog/brand-strategy.webp",
  },
  {
    num: "003",
    slug: "social-media-content",
    title: "Social Media Branding & Content",
    desc: "Consistent content creation, creative direction, and visual storytelling engines built for Instagram, LinkedIn, and modern digital feeds.",
    image: "/blog/content-systems.webp",
  },
  {
    num: "004",
    slug: "meta-ads-campaigns",
    title: "Advertising & Meta Ads Campaigns",
    desc: "Creative advertising design, Meta Ads management (Facebook & Instagram ads), and launch campaigns built to drive qualified enquiries.",
    image: "/blog/meta-ads-growth.webp",
  },
];

const PROGRESS_PILLARS = [
  { num: "01", label: "Identity", width: "100%" },
  { num: "02", label: "Content", width: "60%" },
  { num: "03", label: "Campaigns", width: "40%" },
];

const STUDIO_CRAFT_VISUALS = [
  {
    label: "Identity & Packaging",
    alt: "Matte black hardcover brand book with crimson ribbon and bespoke packaging on dark slate",
    image: "/home-craft-identity.webp",
  },
  {
    label: "Digital Brand Systems",
    alt: "Minimalist dark studio display showing high-contrast geometric grid layouts in black, white, and crimson",
    image: "/home-craft-systems.webp",
  },
  {
    label: "Campaign Production",
    alt: "Moody editorial studio photograph of a matte black cinema camera under tungsten key lighting",
    image: "/home-craft-campaigns.webp",
  },
];

const FEATURED_PANORAMIC = [
  {
    tag: "Client · OOH Marketplace",
    title: "Urban Hoardings",
    alt: "Urban Hoardings brand identity and outdoor billboard advertising campaign designed by BrandOps in Kochi",
    image: "/portfolio/urban-hoardings-clean.webp",
  },
  {
    tag: "Client · Interiors",
    title: "KAD Interior Solutions",
    alt: "KAD Interior Solutions visual identity and modern living campaign creative by BrandOps Kerala",
    image: "/portfolio/kad-interiors-clean.webp",
  },
];

const homeSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/#webpage`,
  url: `${SITE_URL}/`,
  name: "BrandOps — Branding & Creative Agency in Kochi, Kerala",
  description:
    "BrandOps builds complete brand systems, not just logos — combining brand identity, content creation, advertising design, and Meta Ads in Kochi, Kerala.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([{ name: "Home", path: "/" }]);

export default function Home() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <HomeHeroClient />

      {/* Manifesto / Our Ethos */}
      <section className={styles.manifesto}>
        <div className={styles.manifestoInner}>
          <div className={styles.splitGrid} style={{ alignItems: "center" }}>
            <div>
              <div className={`${styles.manifestoLabel} ${styles.revealEl}`}>
                <div className={styles.labelLine} />
                <span>Our Ethos · Kochi, Kerala</span>
              </div>

              <h2 className={`${styles.manifestoText} ${styles.revealEl}`}>
                We build brand systems that connect
                <em className={styles.manifestoEm}> every detail</em> — from
                brand identity and content creation to how your business
                <span className={styles.manifestoMark}>
                  {" "}
                  grows in the market.
                </span>
              </h2>

              <div className={`${styles.manifestoSub} ${styles.revealEl}`}>
                <p>
                  Brand systems, not just logos — serving Kochi, Ernakulam, and
                  brands across Kerala.
                </p>
              </div>
            </div>

            <div
              className={`${styles.revealEl} relative w-full aspect-[16/10] overflow-hidden`}
            >
              <Image
                src="/home-ethos.webp"
                alt="Blind-embossed cream and matte black stationery with paper swatches on travertine stone"
                fill
                sizes="(max-width: 820px) 100vw, 560px"
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Positioning / Capabilities Bridge */}
      <section className={styles.comingSoon}>
        <div className={styles.csInner}>
          <div className={styles.revealEl}>
            <h2 className={styles.csHeading}>
              Strategy
              <br />
              <span className={styles.csHeadingRed}>crafted</span>
              <br />
              for growth.
            </h2>
            <p className={styles.csBody}>
              Based in Kochi, Kerala, BrandOps partners with startups, retail
              and hospitality brands, real estate companies, and growing
              enterprises across India and global markets—mainly the US and the
              Middle East.
            </p>
            <p className={styles.csBody}>
              Whether you need a complete rebrand, cohesive social media
              branding, or performance-led Meta Ads campaigns, we build systems
              that convert attention into trust.
            </p>
          </div>

          <div className={styles.revealEl}>
            {PROGRESS_PILLARS.map((pillar) => (
              <div key={pillar.num} className={styles.csArtBlock}>
                <div className={styles.csArtNumber}>{pillar.num}</div>
                <div className={styles.csArtLabel}>{pillar.label}</div>
                <div
                  className={styles.csArtBar}
                  style={{ width: pillar.width }}
                />
              </div>
            ))}
          </div>
        </div>

        <div
          className="grid grid-cols-3 gap-2.5 sm:gap-4 md:gap-6 max-w-[1200px] mx-auto mt-10 md:mt-16"
        >
          {STUDIO_CRAFT_VISUALS.map((item) => (
            <div
              key={item.label}
              className={`${styles.revealEl} relative aspect-[4/3] overflow-hidden bg-[#0e0e0e]`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 33vw, 380px"
                style={{ objectFit: "cover" }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Marquee */}
      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {Array.from({ length: 8 }).map((_, idx) => (
            <span key={idx} className={styles.marqueeItem}>
              BRAND SYSTEMS, NOT JUST LOGOS
              <span className={styles.marqueeDot}>●</span>
            </span>
          ))}
        </div>
      </div>

      {/* Philosophy / What BrandOps does */}
      <section className={styles.philosophy}>
        <div className={styles.philosophyInner}>
          <div className={`${styles.philosophyHeader} ${styles.revealEl}`}>
            <span className={styles.sectionIndex}>—</span>
            <h2 className={styles.philosophyTitle}>
              Branding, Creative &amp; Advertising Services
            </h2>
          </div>

          <div className={styles.philGrid}>
            {CAPABILITIES.map((item, idx) => (
              <Link
                href={`/services/${item.slug}`}
                key={item.num}
                className={`${styles.philCard} ${styles.revealEl}`}
                style={{
                  transitionDelay: `${idx * 80}ms`,
                  textDecoration: "none",
                }}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className={styles.philCardBgImg}
                  aria-hidden="true"
                />
                <div className={styles.philCardNum}>{item.num}</div>
                <div className={styles.philCardDivider} />
                <h3 className={styles.philCardTitle}>{item.title}</h3>
                <p className={styles.philCardDesc}>{item.desc}</p>
                <div className={styles.philCardArrow}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M7 17L17 7M17 7H7M17 7V17"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Visuals from @brandops_ */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div className={styles.revealEl}>
              <div
                className={styles.pageOverline}
                style={{ marginBottom: "12px" }}
              >
                <span className={styles.labelLine} />
                <span>Selected Work · @brandops_</span>
              </div>
              <h2 className={styles.editorialHeadingDark}>
                Branding &amp; Campaign Portfolio
              </h2>
            </div>
            <Link href="/gallery" className={styles.secondaryBtn}>
              Explore Full Gallery →
            </Link>
          </div>

          <div className={styles.panoramicGrid}>
            {FEATURED_PANORAMIC.map((item) => (
              <Link
                key={item.title}
                href="/gallery"
                className={styles.feedCard}
                style={{ textDecoration: "none" }}
              >
                <div className={styles.caseImageWrap}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className={styles.caseImage}
                  />
                </div>
                <div className={styles.feedCaption}>
                  <span className={styles.feedTag}>{item.tag}</span>
                  <span className={styles.feedTitle}>{item.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Notify / Follow the build */}
      <section className={styles.notify}>
        <div className={styles.notifyInner}>
          <div className={styles.revealEl}>
            <p className={styles.notifyOverline}>Start a Conversation</p>
            <h2 className={styles.notifyTitle}>Build your brand system.</h2>
            <p className={styles.notifyText}>
              Looking for a branding, advertising, or Meta Ads partner in Kochi
              or anywhere in Kerala? Message us on WhatsApp or follow our
              creative work on Instagram.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.notifyBtn}
              >
                <WhatsAppIcon size={16} />
                Chat on WhatsApp
                <span className={styles.btnArrow}>→</span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.secondaryBtn}
              >
                <InstagramIcon size={18} />
                Follow @brandops_
              </a>
            </div>
          </div>

          <div className={`${styles.notifyOrb} ${styles.revealEl}`} />
        </div>
      </section>
    </BrandOpsShell>
  );
}
