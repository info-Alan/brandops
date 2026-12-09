import type { Metadata } from "next";
import BrandOpsShell, {
  InstagramIcon,
  WhatsAppIcon,
} from "@/components/BrandOpsShell";
import ContactFormClient from "@/components/ContactFormClient";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  SITE_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import styles from "../brandops.module.css";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact BrandOps — Branding & Digital Marketing Agency in Kochi",
  description:
    "Contact BrandOps in Kochi, Kerala via WhatsApp (+91 73064 97616) or email for branding, logo design, social media marketing, and Meta Ads enquiries.",
  path: "/contact",
});

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: `${SITE_URL}/contact`,
  name: "Contact BrandOps — Branding & Digital Marketing Agency in Kochi",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);

export default function ContactPage() {
  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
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
            <span>Contact Us · Kochi, Kerala</span>
          </div>
          <h1 className={styles.pageTitle}>
            CONTACT <span className={styles.pageTitleRed}>BRANDOPS</span> IN KOCHI.
          </h1>
          <p className={styles.pageLead}>
            Based in Kochi, Kerala and serving global clients across the US and
            the Middle East. Message us on WhatsApp or send your brief below.
          </p>
        </div>
      </section>

      {/* Contact Split */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className={styles.contactGrid}>
            {/* Left: Direct Channels & WhatsApp */}
            <div className={styles.revealEl}>
              <div className={styles.whatsappCard}>
                <div className={styles.whatsappBadge}>
                  <WhatsAppIcon size={15} />
                  <span>Direct WhatsApp Desk</span>
                </div>
                <h2 className={styles.whatsappTitle}>Chat with BrandOps</h2>
                <p className={styles.whatsappNumber}>{WHATSAPP_DISPLAY}</p>
                <p className={styles.bodyCopyDark}>
                  Start a direct conversation with our Kochi brand &amp;
                  advertising team for project scoping, timelines, or custom
                  proposals.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <WhatsAppIcon size={16} />
                  Open WhatsApp Chat →
                </a>
              </div>

              <div className={styles.channelList}>
                <div className={styles.channelItem}>
                  <div className={styles.channelLabel}>Email</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className={styles.channelValue}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>

                <div className={styles.channelItem}>
                  <div className={styles.channelLabel}>Instagram</div>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.channelValue} inline-flex items-center gap-2`}
                  >
                    <InstagramIcon size={15} />
                    @brandops_
                  </a>
                </div>

                <div className={styles.channelItem}>
                  <div className={styles.channelLabel}>Location</div>
                  <p className={styles.channelValue}>Kochi, Kerala</p>
                </div>
              </div>
            </div>

            {/* Right: Project Brief Form */}
            <ContactFormClient />
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}
