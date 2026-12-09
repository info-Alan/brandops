import type { Metadata } from "next";
import Link from "next/link";
import BrandOpsShell, { WhatsAppIcon } from "@/components/BrandOpsShell";
import { buildWhatsAppUrl, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { SERVICES_DATA } from "@/lib/services";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Branding, Advertising & Meta Ads Services in Kochi | BrandOps",
  description:
    "Explore BrandOps services in Kochi, Kerala: Brand Strategy, Brand Identity Design, Graphic Design, Social Media Marketing, Meta Ads Management, and Creative Campaigns.",
  path: "/services",
});

const PROCESS = [
  {
    step: "Phase 01",
    title: "Discovery",
    desc: "Business workshops, competitor mapping in Kerala and beyond, and audience research to define what makes your brand unmistakable.",
  },
  {
    step: "Phase 02",
    title: "Architecture",
    desc: "Establishing the strategic spine—positioning, verbal identity, and creative direction—before visual execution begins.",
  },
  {
    step: "Phase 03",
    title: "Craft",
    desc: "Designing every mark, brand guideline, ad creative, and content template with disciplined typographic precision.",
  },
  {
    step: "Phase 04",
    title: "Rollout",
    desc: "Delivering production-ready brand books, social content kits, and live Meta Ads campaigns built for measurable growth.",
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Branding, Creative Design, Social Media Marketing & Meta Ads",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: [
    { "@type": "City", name: "Kochi" },
    { "@type": "AdministrativeArea", name: "Ernakulam" },
    { "@type": "State", name: "Kerala" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "BrandOps Services",
    itemListElement: SERVICES_DATA.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.summary,
        url: `${SITE_URL}/services/${s.slug}`,
      },
    })),
  },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
]);

export default function ServicesPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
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
            <span>Services · Kochi &amp; Kerala</span>
          </div>
          <h1 className={styles.pageTitle}>
            BRANDING, CREATIVE &amp; <span className={styles.pageTitleRed}>META ADS</span> IN KOCHI.
          </h1>
          <p className={styles.pageLead}>
            From brand identity design and creative direction to social media
            marketing and Meta Ads management—built for businesses in Kochi,
            Ernakulam, and across Kerala.
          </p>
        </div>
      </section>

      {/* Detailed Service Rows */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          {SERVICES_DATA.map((service) => (
            <div
              key={service.num}
              className={`${styles.serviceRow} ${styles.revealEl}`}
            >
              <div className={styles.serviceIndex}>{service.num}</div>

              <div>
                <h2 className={styles.serviceName}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#e8001a] transition-colors"
                  >
                    {service.title}
                  </Link>
                </h2>
                <p className={styles.serviceSummary}>{service.summary}</p>
                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center gap-2 mt-4 text-xs uppercase tracking-[0.14em] text-[#e8001a] hover:text-white transition-colors"
                >
                  Read Service Guide →
                </Link>
              </div>

              <ul className={styles.deliverableList}>
                {service.deliverables.map((item) => (
                  <li key={item} className={styles.deliverableItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className={styles.sectionOffWhite}>
        <div className={styles.sectionInner}>
          <div className={`${styles.philosophyHeader} ${styles.revealEl}`}>
            <span className={styles.sectionIndex}>—</span>
            <h2 className={styles.philosophyTitle}>Our Process</h2>
          </div>

          <div className={styles.processGrid}>
            {PROCESS.map((p, idx) => (
              <div
                key={p.step}
                className={`${styles.processCard} ${styles.revealEl}`}
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className={styles.processStep}>{p.step}</div>
                <h3 className={styles.processTitle}>{p.title}</h3>
                <p className={styles.processDesc}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.notify}>
        <div className={styles.notifyInner}>
          <div className={styles.revealEl}>
            <p className={styles.notifyOverline}>Start a project</p>
            <h2 className={styles.notifyTitle}>Need a custom scope?</h2>
            <p className={styles.notifyText}>
              Whether you need a complete brand launch, corporate rebranding, or
              ongoing Meta Ads &amp; social media marketing in Kochi, message us
              on WhatsApp for a fast consultation.
            </p>
            <div className={styles.pageHeroActions}>
              <a
                href={buildWhatsAppUrl(
                  "Hi BrandOps! I'd like a custom proposal for my brand."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={16} />
                Message on WhatsApp
              </a>
              <Link href="/contact" className={styles.secondaryBtn}>
                Send Project Brief →
              </Link>
            </div>
          </div>

          <div className={`${styles.notifyOrb} ${styles.revealEl}`} />
        </div>
      </section>
    </BrandOpsShell>
  );
}
