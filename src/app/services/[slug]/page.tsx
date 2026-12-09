import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BrandOpsShell, { WhatsAppIcon } from "@/components/BrandOpsShell";
import { buildWhatsAppUrl, SITE_URL } from "@/lib/constants";
import { buildBreadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { getServiceBySlug, SERVICES_DATA } from "@/lib/services";
import styles from "../../brandops.module.css";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return buildPageMetadata({
      title: "Service Not Found | BrandOps",
      description: "The requested service page could not be found.",
      path: `/services/${slug}`,
    });
  }

  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    image: service.heroImage.src,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: { "@id": `${SITE_URL}/#organization` },
    url: `${SITE_URL}/services/${service.slug}`,
  };

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.shortTitle, path: `/services/${service.slug}` },
  ]);

  return (
    <BrandOpsShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Compact Single-Line Hero */}
      <section className={styles.pageHero}>
        <div className={styles.pageHeroInner}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-white/55 hover:text-white mb-5"
          >
            ← All Services
          </Link>
          <div className={styles.pageOverline}>
            <span className={styles.labelLine} />
            <span>{service.num} · BrandOps Service</span>
          </div>
          <h1 className={styles.pageTitle}>{service.title}</h1>
          <p className={styles.pageLead}>{service.summary}</p>
        </div>
      </section>

      {/* Article-Style Service Explanation + Multi-Image Showcase */}
      <section className={styles.sectionDark}>
        <div className={styles.sectionInner}>
          <div className={styles.blogArticleWrap}>
            <div className="relative w-full aspect-[16/9] overflow-hidden mb-10 bg-[#080808]">
              <Image
                src={service.heroImage.src}
                alt={service.heroImage.alt}
                fill
                priority
                sizes="760px"
                style={{ objectFit: "cover" }}
              />
            </div>

            {service.sections.map((section) => (
              <div key={section.heading} className="mb-10">
                <h2 className="font-[family-name:var(--bo-font-display)] text-3xl text-white tracking-wide mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className={styles.blogParagraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            {/* Secondary Multi-Image Gallery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-10">
              {service.galleryImages.map((img) => (
                <div
                  key={img.src}
                  className="relative w-full aspect-[3/2] overflow-hidden bg-[#080808]"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 370px"
                    style={{ objectFit: "cover" }}
                  />
                </div>
              ))}
            </div>

            {/* Deliverables */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <h2 className="font-[family-name:var(--bo-font-display)] text-2xl text-white tracking-wide mb-5">
                Key Deliverables
              </h2>
              <ul className={styles.deliverableList}>
                {service.deliverables.map((item) => (
                  <li key={item} className={styles.deliverableItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <Link href="/services" className={styles.secondaryBtn}>
                ← Explore All Services
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Hi BrandOps! I'd like a proposal for ${service.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                <WhatsAppIcon size={15} />
                Start a Project on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </BrandOpsShell>
  );
}

